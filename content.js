/**
 * content.js
 * X.com上でキーボードショートカット（Alt+T）を直接監視し、
 * 「翻訳を表示」ボタンをトグルする。
 * chrome.commands を使わずページ内でキーイベントを処理する。
 */

console.log("[X Translator Toggle] content script 読み込み完了");

/**
 * 翻訳ボタンを検索してクリックする。
 * ReactのSynthetic Eventに対応するためMouseEventをdispatchする。
 * @returns {boolean} クリックできたかどうか
 */
function clickTranslationButton() {
  const translationLabels = [
    "翻訳を表示",
    "原文を表示",
    "Show translation",
    "Show original",
    "Traduire",
    "Traducir",
    "Übersetzen",
  ];

  const spans = document.querySelectorAll("span");

  for (const span of spans) {
    const text = span.textContent.trim();
    if (!translationLabels.includes(text)) continue;

    // 子spanを持たない最内spanのみ対象にする
    if (span.querySelector("span")) continue;

    console.log("[X Translator Toggle] 翻訳ボタン発見、クリック実行");
    span.parentElement.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true })
    );
    return true;
  }

  console.log("[X Translator Toggle] 翻訳ボタンが見つかりませんでした");
  return false;
}

/**
 * Alt+T のキーダウンイベントを監視する
 */
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key === "t") {
    console.log("[X Translator Toggle] Ctrl+T 検知");
    event.preventDefault();
    clickTranslationButton();
  }
}, true); // capture: true でX.comより先にイベントを取得
