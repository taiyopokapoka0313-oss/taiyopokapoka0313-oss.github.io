(function () {
  var S = window.SITE || {};

  // ---- お問い合わせ：メール／X のボタン（フォーム本体は form.js） ----
  var I = window.I18N || { t: function (k) { return { mailSubject: "【アプリのお問い合わせ】", mailBody: "アプリ名：\n端末（例：iPhone 15）：\niOSのバージョン：\n\nお問い合わせ内容：\n" }[k]; }, storeCountry: function () { return "jp"; } };
  var mailBtn = document.getElementById("mail-btn");
  // メールの件名・本文の定型文は、表示中の言語に合わせる（言語を切り替えるたびに作り直す）
  function setMail() {
    if (!S.email) { return; }
    mailBtn.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(I.t("mailSubject")) + "&body=" + encodeURIComponent(I.t("mailBody"));
  }
  setMail();

  // ---- X（旧Twitter）：URLが設定されているときだけ表示 ----
  var xBtn = document.getElementById("x-btn");
  if (S.x) {
    xBtn.href = S.x;
    xBtn.hidden = false;
  }

  // ---- App Store リンク（URLが空なら、グレーで押せない表示のまま） ----
  var storeLinks = document.querySelectorAll("[data-store]");
  // 国別のURL（…/jp/app/…）は、表示中の言語の国のストアで開く（日本語＝jp／English＝us／한국어＝kr／Français＝fr）
  function storeUrl(url) { return url.replace(/apps\.apple\.com\/[a-z]{2}\//, "apps.apple.com/" + I.storeCountry() + "/"); }
  function setStores() {
    for (var j = 0; j < storeLinks.length; j++) {
      var u = (S.stores || {})[storeLinks[j].getAttribute("data-store")];
      if (u) { storeLinks[j].href = storeUrl(u); }
    }
  }
  for (var i = 0; i < storeLinks.length; i++) {
    var url = (S.stores || {})[storeLinks[i].getAttribute("data-store")];
    if (url) {
      storeLinks[i].href = storeUrl(url);
      storeLinks[i].target = "_blank";
      storeLinks[i].rel = "noopener";
    } else {
      // URLがないうちは、公式バッジは出さず、グレーの文字ボタンにする
      storeLinks[i].classList.remove("badge");
      storeLinks[i].classList.add("store", "off");
      storeLinks[i].textContent = "App Store";
      storeLinks[i].setAttribute("aria-disabled", "true");
    }
  }

  // プライバシーポリシー：日本語は privacy/、それ以外の言語は英語版 privacy/en/
  // 免責事項：日本語は terms/（アプリ別）、それ以外の言語は英語版 terms/en/（FaceUPのみ）
  var privLink = document.getElementById("privacy-link");
  var termsLink = document.getElementById("terms-link");
  function setPrivacy() {
    var ja = !(I.lang && I.lang() !== "ja");
    if (privLink) { privLink.href = ja ? "privacy/" : "privacy/en/"; }
    if (termsLink) { termsLink.href = ja ? "terms/" : "terms/en/"; }
  }
  setPrivacy();

  // URLが入ったアプリは、「公開予定」の表示を消す
  var soons = document.querySelectorAll("[data-soon-for]");
  for (var k = 0; k < soons.length; k++) {
    if ((S.stores || {})[soons[k].getAttribute("data-soon-for")]) { soons[k].hidden = true; }
  }

  document.addEventListener("langchange", function () { setMail(); setStores(); setPrivacy(); });

  // ---- トップのアイコン列を横にループ表示（動きを減らす設定の人は、そのまま中央に並べる） ----
  var hi = document.querySelector(".hero-icons");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hi && !reduce) {
    var icons = [].slice.call(hi.children);
    var group = document.createElement("div");
    group.className = "hi-group";
    for (var n = 0; n < icons.length; n++) { group.appendChild(icons[n].cloneNode(true)); }
    var track = document.createElement("div");
    track.className = "hi-track";
    track.appendChild(group);
    track.appendChild(group.cloneNode(true));
    track.appendChild(group.cloneNode(true));
    hi.textContent = "";
    hi.appendChild(track);
    hi.classList.add("loop");
  }
})();
