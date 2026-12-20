// お問い合わせフォーム。送り先は config.js の formEndpoint（Google Apps Script）。
// ・URLの ?app=faceup|qc3|qc2|nikyu|site&target=…&info=…（アプリのお問い合わせボタン）で、対象・画面名・アプリ情報を入れる。
// ・問題画面の「！」ボタンは &type=content&place=… も付ける。place は問題の場所の文字列で、入力済みとして出す（「選び直す」で選択肢に戻る）。
// ・「問題の場所」の選択肢は questions-index.js（toppa のアプリだけ。toppa は日本語のみなので訳さない）。
(function () {
  var S = window.SITE || {};
  var form = document.getElementById("contact-form");
  if (!form || !S.formEndpoint) { return; }   // 送り先が無いあいだは、メールのボタンだけを出す

  var I = window.I18N;
  var Q = window.QUESTION_INDEX || {};
  var params = new URLSearchParams(location.search);
  var NAMES = { faceup: "FaceUP", qc3: "QC検定3級（toppa）", qc2: "QC検定2級（toppa）", nikyu: "二級建築士（toppa）", site: "Webサイト・その他" };
  var MODES = { drill: "DRILL", drill3: "DRILL（3級問題）", mock: "模擬試験", step: "STEP" };
  var ROMAN = ["Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ", "Ⅴ", "Ⅵ", "Ⅶ", "Ⅷ", "Ⅸ", "Ⅹ", "Ⅺ", "Ⅻ"];

  var $ = function (id) { return document.getElementById(id); };
  var app = $("f-app"), type = $("f-type"), screenName = $("f-screen"), message = $("f-message"), email = $("f-email");
  var place = $("f-place"), mode = $("f-mode"), sub = [$("f-sub1"), $("f-sub2"), $("f-sub3")];
  var submit = $("f-submit"), error = $("f-error"), done = $("f-done");
  var startTarget = params.get("target") || "";
  // アプリの問題画面から来たときの「問題の場所」。アプリが作った文字列をそのまま送る（公開中の版と選択肢の番号がずれても、正しく届く）
  var given = (params.get("place") || "").slice(0, 200);
  var givenApp = params.get("app");
  function useGiven() { return !!given && app.value === givenApp; }
  function showGiven() {
    var on = useGiven();
    $("f-given").hidden = !on;
    mode.parentNode.hidden = on;
    $("f-given-text").textContent = on ? given.replace(/ \/ /g, "\u00a0/\u00a0") : "";   // 「4 / 19」が途中で折り返さないように
  }

  // ---------- 選択肢を作る ----------
  function fill(select, placeholder, items) {
    var keep = select.value;
    select.textContent = "";
    select.add(new Option(placeholder, ""));
    for (var i = 0; i < items.length; i++) { select.add(new Option(items[i][1], items[i][0])); }
    select.value = keep;
    if (select.selectedIndex < 0) { select.value = ""; }
  }

  function isToppa() { return !!Q[app.value]; }

  function setTypes() {
    var keys = ["bug", "request", "question"];
    if (isToppa()) { keys.push("content"); }
    keys.push("other");
    fill(type, I.t("fChoose"), keys.map(function (k) { return [k, I.t("type_" + k)]; }));
  }

  // 画面・機能名：FaceUP とサイトの問い合わせで出す（toppa は「問題の場所」を使う。アプリから値が来たときだけ出す）
  function setFields() {
    var toppa = isToppa();
    place.hidden = !toppa;
    $("f-screen-row").hidden = !app.value || (toppa && !screenName.value);
  }

  function setModes() {
    var d = Q[app.value];
    if (!d) { return; }
    var keys = ["drill"];
    if (d.drill3) { keys.push("drill3"); }
    keys.push("mock");
    if (d.step.length) { keys.push("step"); }
    fill(mode, "指定しない", keys.map(function (k) { return [k, MODES[k]]; }));
  }

  function show(i, label, items) {
    sub[i].parentNode.hidden = false;
    sub[i].previousElementSibling.textContent = label;
    fill(sub[i], "選んでください", items);
  }

  function hideFrom(i) {
    for (var k = i; k < sub.length; k++) { sub[k].parentNode.hidden = true; sub[k].value = ""; }
  }

  function range(n, text) {
    var out = [];
    for (var i = 1; i <= n; i++) { out.push([String(i), text(i)]); }
    return out;
  }

  function list(arr) { return arr.map(function (x, i) { return [String(i), x.label]; }); }

  // changed：何番目の選択が変わったか（-1＝出題の種類）。それより後ろを作り直す
  function setPlace(changed) {
    var d = Q[app.value], m = mode.value;
    hideFrom(changed + 1);
    if (!d || !m) { return; }
    var v1 = sub[0].value, v2 = sub[1].value;
    if (m === "drill" || m === "drill3") {
      if (changed < 0) { show(0, "章", list(d[m])); }
      else if (changed === 0 && v1) {
        var total = d[m][v1].total;
        show(1, "問題番号（画面上の「番号 / 全体」）", range(total, function (n) { return n + " / " + total; }));
      }
    } else if (m === "step") {
      if (changed < 0) { show(0, "章", list(d.step)); }
      else if (changed === 0 && v1) {
        show(1, "STEP番号", d.step[v1].steps.map(function (n) { return [String(n), "STEP " + (ROMAN[n - 1] || n)]; }));
      }
    } else if (m === "mock") {
      if (changed < 0) { show(0, d.mockTitles[0], d.mock.map(function (x, i) { return [String(i), x.name]; })); }
      else if (changed === 0 && v1) { show(1, d.mockTitles[1], list(d.mock[v1].chapters)); }
      else if (changed === 1 && v2) {
        show(2, "小問", d.mock[v1].chapters[v2].questions.map(function (x, i) { return [String(i), x]; }));
      }
    }
  }

  // 送る内容に入れる「問題の場所」の文字列（アプリの画面の表示に合わせる）
  function placeText() {
    if (useGiven()) { return given; }
    var d = Q[app.value], m = mode.value;
    if (!d || !m) { return ""; }
    var parts = [MODES[m]];
    var v1 = sub[0].value, v2 = sub[1].value, v3 = sub[2].value;
    if (!v1) { return parts[0]; }
    if (m === "mock") {
      parts.push(d.mock[v1].name);
      if (v2) { parts.push(d.mock[v1].chapters[v2].label); }
      if (v3) { parts.push(d.mock[v1].chapters[v2].questions[v3]); }
    } else {
      parts.push(d[m][v1].label);
      if (v2) { parts.push(m === "step" ? "STEP " + (ROMAN[v2 - 1] || v2) : v2 + " / " + d[m][v1].total); }
    }
    return parts.join("　");
  }

  app.addEventListener("change", function () {
    screenName.value = "";
    mode.value = "";
    hideFrom(0);
    setTypes(); setModes(); setFields(); showGiven();
  });
  $("f-given-change").addEventListener("click", function () {
    given = "";
    showGiven();
    mode.focus();
  });
  mode.addEventListener("change", function () { setPlace(-1); });
  sub.forEach(function (s, i) { s.addEventListener("change", function () { setPlace(i); }); });

  // ---------- 送信 ----------
  function values() {
    return {
      app: app.value,
      appName: NAMES[app.value] || "",
      type: type.value,
      typeName: type.value ? type.options[type.selectedIndex].text : "",
      place: placeText(),
      screen: screenName.value.trim(),
      message: message.value.trim(),
      email: email.value.trim(),
      info: params.get("info") || "",
      lang: I.lang(),
      website: $("f-website").value   // 人には見えない欄。ここに入っていたら自動送信とみなす
    };
  }

  function fail(text, el) {
    error.textContent = text;
    error.hidden = false;
    if (el) { el.focus(); }
  }

  // 送れなかったとき：書いた内容を入れたメールを作れるようにする（打ち直さなくてすむ）
  function failWithMail(v) {
    fail(I.t("fFail") + " ");
    var a = document.createElement("a");
    var body = [v.appName, v.typeName, v.place, v.screen, "", v.message, "", v.info].join("\n");
    a.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(I.t("mailSubject")) + "&body=" + encodeURIComponent(body);
    a.textContent = I.t("fFailMail");
    error.appendChild(a);
  }

  function busy(on) {
    submit.disabled = on;
    submit.textContent = I.t(on ? "fSending" : "fSend");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (submit.disabled) { return; }
    error.hidden = true;
    var v = values();
    if (!v.app) { return fail(I.t("fErrApp"), app); }
    if (!v.type) { return fail(I.t("fErrType"), type); }
    if (!v.message) { return fail(I.t("fErrMessage"), message); }
    if (v.email && !email.checkValidity()) { return fail(I.t("fErrEmail"), email); }

    busy(true);
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 30000);
    // Content-Type を text/plain にすると、事前確認（preflight）なしで Apps Script に届く
    fetch(S.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(v),
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r || !r.ok) { throw new Error("not ok"); }
        try { if (v.email) { localStorage.setItem("contactEmail", v.email); } } catch (err) {}
        form.hidden = true;
        done.hidden = false;
        done.scrollIntoView({ block: "center" });
      })
      .catch(function () { failWithMail(v); })
      .then(function () { clearTimeout(timer); busy(false); });
  });

  $("f-again").addEventListener("click", function () {
    message.value = "";
    done.hidden = true;
    form.hidden = false;
  });

  document.addEventListener("langchange", function () { setTypes(); busy(submit.disabled); error.hidden = true; });

  // ---------- 最初の状態 ----------
  var from = params.get("app");
  // 二級建築士はまだ公開前なので、アプリのお問い合わせボタンから来たときだけ選択肢に出す
  if (from === "nikyu") {
    var option = new Option(NAMES.nikyu, "nikyu");
    option.lang = "ja";
    app.add(option, app.querySelector('option[value="site"]'));
  }
  if (NAMES[from]) { app.value = from; }
  screenName.value = startTarget;
  try { email.value = localStorage.getItem("contactEmail") || ""; } catch (err) {}
  setTypes(); setModes(); setFields(); hideFrom(0); showGiven();
  if (params.get("type") === "content" && isToppa()) { type.value = "content"; }
  form.hidden = false;
  $("mail-btn").hidden = true;
  if (NAMES[from]) { document.getElementById("contact").scrollIntoView(); }
})();
