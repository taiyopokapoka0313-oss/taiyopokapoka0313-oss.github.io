// 多言語（日本語／English／한국어／Français）の辞書と切り替え。
// ・文章は index.html に日本語で直接書いてある（JSが動かなくても読める）。ここには各言語の訳を持つ。
// ・index.html の data-i18n="キー"（中身を置き換え）／data-i18n-alt／data-i18n-aria／data-i18n-placeholder で対応づける。
// ・言語の決まり方：URLの ?lang=en|ko|fr|ja ＞ 前に選んだ言語（このブラウザに保存）＞ ブラウザの言語 ＞ 日本語
(function () {
  var LANGS = ["ja", "en", "ko", "fr"];
  var NAMES = { ja: "日本語", en: "English", ko: "한국어", fr: "Français" };
  // FaceUP の App Store ページを、その言語の国のストアで開く
  var STORE_CC = { ja: "jp", en: "us", ko: "kr", fr: "fr" };

  var D = {
    ja: {
      title: "Outumn apps｜サポート",
      desc: "FaceUP（小顔トレーニング）と toppa シリーズ（資格勉強アプリ）のサポートページ。お問い合わせ・アプリ紹介。",
      langLabel: "言語",
      navContact: "お問い合わせ",
      heroTitle: "小さな習慣を、<br>大きな実りに。",
      appsTitle: "アプリ紹介",
      tagFace: "ヘルスケア",
      faceupIcon: "FaceUP のアイコン",
      badgeAlt: "App Storeからダウンロード",
      contactTitle: "お問い合わせ",
      mail: "メール", xBtn: "Xでメッセージを送る",
      privacy: "プライバシーポリシー",
      terms: "免責事項・利用規約",
      fApp: "対象のアプリ",
      fReq: "必須",
      fChoose: "選んでください",
      fAppSite: "Webサイト・その他",
      fType: "種類",
      type_bug: "不具合",
      type_request: "ご要望",
      type_question: "質問",
      type_content: "問題・解説の誤り",
      type_other: "その他",
      fScreen: "画面・機能名（任意）",
      fMessage: "内容",
      fMessagePh: "できるだけ具体的にご記入ください。",
      fEmail: "メールアドレス（任意）",
      fEmailNote: "返信が必要な場合にご記入ください。",
      fSend: "送信する",
      fSending: "送信中…",
      fDone: "送信しました。ありがとうございます。<br>返信には数日かかることがあります。",
      fAgain: "続けて送る",
      fErrApp: "対象のアプリを選んでください。",
      fErrType: "種類を選んでください。",
      fErrMessage: "内容を入力してください。",
      fErrEmail: "メールアドレスの形を確認してください。",
      fFail: "送信できませんでした。",
      fFailMail: "メールで送る",
      mailSubject: "【アプリのお問い合わせ】",
      mailBody: "アプリ名：\n端末（例：iPhone 15）：\niOSのバージョン：\n\nお問い合わせ内容：\n"
    },
    en: {
      title: "Outumn apps | Support",
      desc: "Support for FaceUP (face training) and the toppa series (study apps for certification exams): contact and app info.",
      langLabel: "Language",
      navContact: "Contact",
      heroTitle: "Small habits,<br>big harvests.",
      appsTitle: "Our apps",
      tagFace: "Health & Fitness",
      faceupIcon: "FaceUP icon",
      badgeAlt: "Download on the App Store",
      contactTitle: "Contact us",
      mail: "Email", xBtn: "Message us on X",
      privacy: "Privacy Policy",
      terms: "Disclaimer",
      fApp: "App",
      fReq: "Required",
      fChoose: "Please select",
      fAppSite: "Website / Other",
      fType: "Type",
      type_bug: "Bug",
      type_request: "Feature request",
      type_question: "Question",
      type_content: "Error in a question or explanation",
      type_other: "Other",
      fScreen: "Screen or feature (optional)",
      fMessage: "Message",
      fMessagePh: "Please be as specific as you can.",
      fEmail: "Email address (optional)",
      fEmailNote: "Enter it if you'd like a reply.",
      fSend: "Send",
      fSending: "Sending…",
      fDone: "Sent. Thank you!<br>Replies may take a few days.",
      fAgain: "Send another",
      fErrApp: "Please select an app.",
      fErrType: "Please select a type.",
      fErrMessage: "Please enter your message.",
      fErrEmail: "Please check your email address.",
      fFail: "We couldn't send your message.",
      fFailMail: "Send it by email",
      mailSubject: "[App inquiry]",
      mailBody: "App name:\nDevice (e.g. iPhone 15):\niOS version:\n\nYour message:\n"
    },
    ko: {
      title: "Outumn apps | 고객 지원",
      desc: "FaceUP(얼굴 트레이닝)과 toppa 시리즈(자격시험 공부 앱)의 고객 지원 페이지예요. 문의와 앱 소개를 볼 수 있어요.",
      langLabel: "언어",
      navContact: "문의하기",
      heroTitle: "작은 습관이<br>큰 결실이 되도록.",
      appsTitle: "앱 소개",
      tagFace: "건강 및 피트니스",
      faceupIcon: "FaceUP 아이콘",
      badgeAlt: "App Store에서 다운로드",
      contactTitle: "문의하기",
      mail: "이메일", xBtn: "X로 메시지 보내기",
      privacy: "개인정보 처리방침",
      terms: "면책 사항",
      fApp: "문의 대상 앱",
      fReq: "필수",
      fChoose: "선택해 주세요",
      fAppSite: "웹사이트 · 기타",
      fType: "문의 유형",
      type_bug: "오류",
      type_request: "요청 사항",
      type_question: "질문",
      type_content: "문제·해설의 오류",
      type_other: "기타",
      fScreen: "화면·기능 이름 (선택)",
      fMessage: "문의 내용",
      fMessagePh: "가능한 한 구체적으로 적어 주세요.",
      fEmail: "이메일 주소 (선택)",
      fEmailNote: "답장을 원하시면 입력해 주세요.",
      fSend: "보내기",
      fSending: "보내는 중…",
      fDone: "보냈어요. 감사합니다!<br>답변은 며칠 걸릴 수 있어요.",
      fAgain: "하나 더 보내기",
      fErrApp: "앱을 선택해 주세요.",
      fErrType: "문의 유형을 선택해 주세요.",
      fErrMessage: "내용을 입력해 주세요.",
      fErrEmail: "이메일 주소를 확인해 주세요.",
      fFail: "보내지 못했어요.",
      fFailMail: "이메일로 보내기",
      mailSubject: "[앱 문의]",
      mailBody: "앱 이름:\n기기(예: iPhone 15):\niOS 버전:\n\n문의 내용:\n"
    },
    fr: {
      title: "Outumn apps | Assistance",
      desc: "Assistance pour FaceUP (entraînement du visage) et la série toppa (applis de révision pour examens) : contact et présentation des applis.",
      langLabel: "Langue",
      navContact: "Contact",
      heroTitle: "De petites habitudes,<br>de belles récoltes.",
      appsTitle: "Nos applis",
      tagFace: "Santé et remise en forme",
      faceupIcon: "Icône de FaceUP",
      badgeAlt: "Télécharger dans l'App Store",
      contactTitle: "Nous contacter",
      mail: "E-mail", xBtn: "Nous écrire sur X",
      privacy: "Politique de confidentialité",
      terms: "Avertissement",
      fApp: "Application",
      fReq: "Obligatoire",
      fChoose: "Choisissez",
      fAppSite: "Site web / Autre",
      fType: "Type de message",
      type_bug: "Bug",
      type_request: "Suggestion",
      type_question: "Question",
      type_content: "Erreur dans une question ou une explication",
      type_other: "Autre",
      fScreen: "Écran ou fonctionnalité (facultatif)",
      fMessage: "Message",
      fMessagePh: "Merci d'être aussi précis que possible.",
      fEmail: "Adresse e-mail (facultatif)",
      fEmailNote: "Indiquez-la si vous souhaitez une réponse.",
      fSend: "Envoyer",
      fSending: "Envoi…",
      fDone: "Message envoyé. Merci !<br>La réponse peut prendre quelques jours.",
      fAgain: "Envoyer un autre message",
      fErrApp: "Choisissez une application.",
      fErrType: "Choisissez un type de message.",
      fErrMessage: "Saisissez votre message.",
      fErrEmail: "Vérifiez votre adresse e-mail.",
      fFail: "L'envoi a échoué.",
      fFailMail: "Envoyer par e-mail",
      mailSubject: "[Question sur une appli]",
      mailBody: "Nom de l'appli :\nAppareil (ex. iPhone 15) :\nVersion d'iOS :\n\nVotre message :\n"
    }
  };

  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && D[q]) { return q; }
    try { var s = localStorage.getItem("lang"); if (s && D[s]) { return s; } } catch (e) {}
    var nav = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "ja"]);
    for (var i = 0; i < nav.length; i++) {
      var p = String(nav[i]).slice(0, 2).toLowerCase();
      if (D[p]) { return p; }
    }
    return "ja";
  }

  var cur = "ja";

  function t(key) { return (D[cur] && D[cur][key] !== undefined) ? D[cur][key] : D.ja[key]; }

  function each(attr, fn) {
    var els = document.querySelectorAll("[" + attr + "]");
    for (var i = 0; i < els.length; i++) { fn(els[i], els[i].getAttribute(attr)); }
  }

  function apply(lang, save) {
    if (!D[lang]) { lang = "ja"; }
    cur = lang;
    document.documentElement.lang = lang;
    document.title = t("title");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) { meta.setAttribute("content", t("desc")); }
    each("data-i18n", function (el, k) { el.innerHTML = t(k); });
    each("data-i18n-alt", function (el, k) { el.setAttribute("alt", t(k)); });
    each("data-i18n-placeholder", function (el, k) { el.setAttribute("placeholder", t(k)); });
    each("data-i18n-aria", function (el, k) { el.setAttribute("aria-label", t(k)); });
    // App Store の公式バッジは言語ごとのファイル（assets/badges/appstore-<言語>.svg）。無い言語は日本語版のまま
    var badges = document.querySelectorAll("img[data-badge]");
    for (var b = 0; b < badges.length; b++) {
      (function (img) {
        var want = "assets/badges/appstore-" + lang + ".svg";
        img.onerror = function () { img.onerror = null; img.src = "assets/badges/appstore-ja.svg"; };
        img.src = want;
      })(badges[b]);
    }
    // 選択中の言語の表示
    var label = document.getElementById("lang-current");
    if (label) { label.textContent = NAMES[lang]; }
    var items = document.querySelectorAll("#lang-menu [data-lang]");
    for (var i = 0; i < items.length; i++) {
      var on = items[i].getAttribute("data-lang") === lang;
      items[i].setAttribute("aria-current", on ? "true" : "false");
    }
    if (save) {
      try { localStorage.setItem("lang", lang); } catch (e) {}
      // URLの ?lang=… も選んだ言語に合わせる（残したままだと、再読み込みで元の言語に戻るため）。ほかの ?app=… などはそのまま
      try {
        var u = new URL(location.href);
        if (u.searchParams.has("lang")) { u.searchParams.set("lang", lang); history.replaceState(null, "", u.toString()); }
      } catch (e) {}
    }
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function init() {
    // 言語メニュー（<details>）：選んだら閉じる／外側をタップしても閉じる
    var menu = document.getElementById("lang-menu");
    var box = document.getElementById("lang-box");
    if (menu && box) {
      for (var i = 0; i < LANGS.length; i++) {
        var li = document.createElement("li");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-lang", LANGS[i]);
        btn.setAttribute("lang", LANGS[i]);
        btn.textContent = NAMES[LANGS[i]];
        li.appendChild(btn);
        menu.appendChild(li);
      }
      menu.addEventListener("click", function (e) {
        var b = e.target.closest("[data-lang]");
        if (!b) { return; }
        apply(b.getAttribute("data-lang"), true);
        box.removeAttribute("open");
      });
      document.addEventListener("click", function (e) { if (!box.contains(e.target)) { box.removeAttribute("open"); } });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") { box.removeAttribute("open"); } });
    }
    apply(pick(), false);
  }

  window.I18N = { t: t, lang: function () { return cur; }, storeCountry: function () { return STORE_CC[cur] || "jp"; }, apply: apply };

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
