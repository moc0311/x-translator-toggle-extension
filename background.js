/**
 * background.js
 * キーボードショートカット（Alt+T）を受信し、
 * scripting.executeScript でページ内に直接関数を注入して実行する。
 * メッセージパッシングを使わないため、content scriptの状態に依存しない。
 */

console.log("[X Translator Toggle] Service Worker 起動");

chrome.commands.onCommand.addListener(async (command) => {
  console.log("[X Translator Toggle] コマンド受信:", command);

  if (command !== "toggle-translation") {
    console.log("[X Translator Toggle] 対象外コマンド、スキップ");
    return;
  }

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  console.log("[X Translator Toggle] アクティブタブ:", tab?.url);

  if (!tab?.id) {
    console.log("[X Translator Toggle] タブが見つからない");
    return;
  }

  if (!tab.url?.includes("x.com")) {
    console.log("[X Translator Toggle] X.comではないのでスキップ");
    return;
  }

  console.log("[X Translator Toggle] executeScript 実行中...");
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: toggleTranslation,
    });
    console.log("[X Translator Toggle] executeScript 完了");
  } catch (e) {
    console.error("[X Translator Toggle] executeScript エラー:", e);
  }
});

/**
 * ページ内で実行される翻訳トグル関数。
 * この関数はシリアライズされてページに注入されるため、
 * 外部スコープの変数は参照できない。
 */
function toggleTranslation() {
  const translationLabels = [
    "翻訳を表示",
    "Show translation",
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

    // ReactのSynthetic Eventに対応するため、親要素にMouseEventをdispatchする
    span.parentElement.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true })
    );
    console.log("[X Translator Toggle] クリックしました:", clickTarget);
    return;
  }

  console.log("[X Translator Toggle] 翻訳ボタンが見つかりませんでした");
}
