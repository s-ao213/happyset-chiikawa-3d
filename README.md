# ハッピーセット「ちいかわ」3Dおもちゃ図鑑

## 目的

LiDARで計測したGLBモデルをWebブラウザ上で表示し、従来の正面画像だけでは分かりにくいおもちゃの背面・側面・立体感を360度から確認できるようにする授業課題です。

## 使用技術

- HTML5
- CSS3
- JavaScript
- Google `<model-viewer>` 4.0.0（CDN）
- Google Fonts「M PLUS Rounded 1c」

Node.jsやビルドツールは使用していません。

## フォルダ構成

```text
happyset-chiikawa-3d/
├─ index.html
├─ css/style.css
├─ js/main.js
├─ models/
│  ├─ model-01.glb
│  ├─ model-02.glb
│  ├─ model-03.glb
│  └─ model-04.glb
├─ README.md
└─ sources.md
```

## GitHub Pagesでの公開

このフォルダの内容をGitHubリポジトリへ配置し、リポジトリの **Settings → Pages** で公開元のブランチとフォルダを指定します。すべて相対パスで参照しているため、サブディレクトリ形式のGitHub Pagesでも動作します。

ローカル確認時は `file://` で直接開かず、VS CodeのLive Serverなど任意の静的HTTPサーバーを使用してください。

## 3Dモデルの操作

- ドラッグ／スワイプ：回転
- マウスホイール／ピンチ：拡大・縮小
- 自動回転ボタン：開始・停止
- 正面へ戻すボタン：初期カメラへ戻す
- 大きく見るボタン：画面いっぱいに近いサイズで表示

## モデル対応表

| 掲載ファイル | 元ファイル | キャラクター | 掲載区分 |
|---|---|---|---|
| model-01.glb | furuhonya.glb | 古本屋 | 第2弾 |
| model-02.glb | momonga.glb | モモンガ | 第2弾 |
| model-03.glb | si-sa-.glb | シーサー | 第2弾 |
| model-04.glb | usagi.glb | うさぎ | 第2弾 |

元のGLBは変更せず、名前だけ英数字へ統一してコピーしています。

## 既知の注意点

- 初回表示にはGLBとCDNライブラリの読み込み時間がかかる場合があります。
- オフライン環境では`<model-viewer>`とWebフォントを取得できません。
- 端末性能やブラウザによって3D表示速度が異なります。
- 実際の商品情報は公式サイトで確認してください。

## 動作確認対象

Windows版の最新Google ChromeまたはMicrosoft Edgeを想定しています。
