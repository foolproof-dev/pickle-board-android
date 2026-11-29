# Google Play ストア掲載情報（下書き）

Play Console「ストアの設定」→「メインのストアの掲載情報」に貼り付けて使ってください。
文字数制限：アプリ名 30 / 簡単な説明 80 / 詳しい説明 4000

---

## 日本語（ja-JP）

### アプリ名（30 文字以内）
```
pickle-board - ピックルボール得点板
```

### 簡単な説明（80 文字以内）
```
ピックルボール（ダブルス）用のスコアボード。公式ルール準拠のサーブ管理と英語スコアコール付き。
```

### 詳しい説明（4000 文字以内）
```
pickle-board は、ピックルボールのダブルス戦に特化したシンプルなスコアボードアプリです。
画面をタップするだけで、公式ルールに沿ったスコアとサーブ権を自動で管理します。

■ 主な機能
・公式ダブルスルール対応
　11 点先取・2 点差、サーバー #1 / #2、サイドアウト、ゲーム開始時の特別ルールを自動処理
・スコアコール読み上げ
　「eight three two」のように、サーブ前の正しいコールを英語で読み上げます
・得点盤モード
　横向きで大きなスコアを表示。コート脇に置いて全員で確認できます
・ゲーム結果画面
　勝者・最終スコア・マッチカウントを表示。画像として保存・共有できます
・Undo / リセット / 新しい試合、チーム名の編集
・ルール解説
　基本・スコア・サーブ・ツーバウンド・キッチン・フォルトをアプリ内で確認できます
・試合中は画面が消灯しません

■ こんな方に
・ピックルボールを始めたばかりでスコアコールに自信がない
・練習試合で得点を忘れてしまう
・コート脇に置ける大きなスコア表示が欲しい

■ 広告・データ収集について
本バージョンは広告を表示せず、個人情報の収集も行いません。
スコアやチーム名は端末内でのみ処理されます。

ご意見・不具合報告は GitHub Issues までお寄せください。
https://github.com/foolproof-dev/pickle-board-android/issues
```

---

## English（en-US）

### App name (max 30)
```
pickle-board: Pickleball Score
```

### Short description (max 80)
```
Simple pickleball doubles scoreboard with official serve rules and voice score calls.
```

### Full description (max 4000)
```
pickle-board is a simple scoreboard built specifically for pickleball doubles.
Just tap the screen — the app tracks the score and serving team according to the official rules.

■ Features
• Official doubles scoring
  11 points, win by 2, server #1 / #2, side-outs and the first-serve rule are handled automatically
• Voice score call
  Announces the correct call before each serve, e.g. "eight three two"
• Scoreboard mode
  Large landscape display you can place beside the court for everyone to see
• Game result screen
  Shows the winner, final score and match count — save or share it as an image
• Undo / Reset / New Game, editable team names
• Built-in rules guide
  Basics, scoring, serving, two-bounce rule, kitchen (non-volley zone) and faults
• Screen stays awake during play

■ Perfect for
• Beginners who aren't confident calling the score yet
• Casual games where everyone keeps forgetting the score
• Anyone who wants a big, readable scoreboard courtside

■ Ads & privacy
This version shows no ads and collects no personal data.
Scores and team names are processed only on your device.

Feedback and bug reports: https://github.com/foolproof-dev/pickle-board-android/issues
```

---

## カテゴリ・その他

| 項目 | 値 |
|---|---|
| アプリのカテゴリ | スポーツ |
| タグ | スポーツ, スコアボード, ピックルボール |
| メールアドレス（デベロッパー連絡先、公開されます） | （あなたのメールアドレス） |
| ウェブサイト | https://foolproof-dev.github.io/pickle-board-android/ |
| プライバシーポリシー | https://foolproof-dev.github.io/pickle-board-android/privacy-policy.html |

## グラフィック素材（このフォルダ）

| ファイル | 用途 | 仕様 |
|---|---|---|
| `play-store-icon-512.png` | アプリアイコン | 512×512 PNG（必須） |
| `feature-graphic-1024x500.png` | フィーチャーグラフィック | 1024×500 PNG/JPG（必須） |
| スクリーンショット | スマートフォン | 2〜8 枚、16:9 または 9:16、最短辺 320px 以上・最長辺 3840px 以下（必須） |

### スクリーンショットの撮り方（エミュレータ）

Android Studio のエミュレータ右側ツールバーの **カメラアイコン**（Take screenshot）で PNG が保存されます。
おすすめの構成（縦 4 枚 + 横 1 枚）：

1. サーブ選択画面（「Who serves first?」）
2. 試合中の通常画面（サーブ側がハイライトされている状態）
3. ゲーム結果画面
4. ルール解説モーダル
5. 得点盤モード（横画面）

> 撮影前にステータスバーの時刻・バッテリーが気になる場合は、エミュレータ設定の「Demo mode」を使うと綺麗に揃います。
