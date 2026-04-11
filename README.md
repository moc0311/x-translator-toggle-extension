# X Translator Toggle

X.com（Twitter）の個別ポストページで、キーボードショートカット（Ctrl+T）を使って「翻訳を表示 / 原文を表示」をトグルする Chrome 拡張機能です。

## 機能

- **Ctrl+T** を押すと、表示中のポストの翻訳ボタンを自動クリック
- 「翻訳を表示」「原文を表示」「Show translation」「Show original」など、多言語の翻訳ボタンに対応
- X.com のみで動作（他サイトには影響なし）

## 対応ショートカット

| キー | 動作 |
|------|------|
| `Ctrl + T` | 翻訳を表示 / 原文を表示 をトグル |

## インストール方法

1. このリポジトリをクローン、またはダウンロードします

```bash
git clone https://github.com/moc0311/X_translator_toggle_extension.git
```

2. Chrome で `chrome://extensions` を開きます
3. 右上の「デベロッパーモード」をオンにします
4. 「パッケージ化されていない拡張機能を読み込む」をクリックします
5. ダウンロードしたフォルダを選択します

## 使い方

1. X.com の個別ポストページを開きます（例: `https://x.com/user/status/xxxxx`）
2. 翻訳可能なポストで **Ctrl+T** を押します
3. 「翻訳を表示」が自動クリックされます。もう一度押すと「原文を表示」に戻ります

## ファイル構成

```
X_translator_toggle_extension/
├── manifest.json   # 拡張機能の設定ファイル（Manifest V3）
├── content.js      # X.com ページ内でキーイベントを監視・処理
├── background.js   # Service Worker（現在は未使用）
└── README.md
```

## 動作の仕組み

`content.js` が X.com のページに挿入され、`keydown` イベントを `capture: true` でリッスンします。Ctrl+T を検知すると、ページ内の `<span>` 要素から翻訳ボタンを探し、React の Synthetic Event に対応するため親要素に `MouseEvent` を dispatch してクリックをシミュレートします。

## 対応ラベル

以下のテキストを持つボタンを翻訳ボタンとして認識します：

- 翻訳を表示 / 原文を表示（日本語）
- Show translation / Show original（英語）
- Traduire（フランス語）
- Traducir（スペイン語）
- Übersetzen（ドイツ語）

## 動作環境

- Google Chrome（Manifest V3 対応）
- 対象サイト: `https://x.com/*`

## ライセンス

MIT
