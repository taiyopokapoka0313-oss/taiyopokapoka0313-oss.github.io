// サイトの設定（ここだけ直せば、ページの中身を触らずに済みます）
window.SITE = {
  // 連絡先メール（公開されます）
  email: "taiyo.pokapoka0313@gmail.com",

  // X（旧Twitter）のアカウントURL。空のままだと、Xのボタンは表示されません。
  // 例：https://x.com/アカウント名
  x: "",

  // お問い合わせフォームの送り先（Google Apps Script のウェブアプリのURL）。
  // 空のあいだはフォームを出さず、「メール」のボタンだけになる。受け取り側のプログラムは _受け取り/Code.gs（非公開）。
  formEndpoint: "https://script.google.com/macros/s/AKfycbzXE5WzVKpRcaMdioav7hQlifxa4U3rRc4Yo5PfH0YFL-QeQZEPu_P5J-PfEyCal3DJ6w/exec",

  // App Store のリンク（toppaのQC3級・QC2級は index.html に直接書いてある。空のものは、グレーで押せない表示になる）
  stores: {
    faceup: "https://apps.apple.com/jp/app/id6790339306"
  }
};
