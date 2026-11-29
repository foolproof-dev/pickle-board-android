# 📋 初版リリース チェックリスト（広告なし v1.0）

上から順に進めれば Google Play 公開まで到達できるように並べています。
`[AI]` は実装済み、`[You]` はあなたの作業です。

---

## 0. 準備済みのもの `[AI]`

- [x] アプリ本体（結果画面・画像共有・広告 OFF スイッチ）
- [x] アプリアイコン（全解像度 + adaptive icon）／スプラッシュ画面
- [x] リリース署名の仕組み（`android/keystore.properties` を置くだけで署名される）
- [x] プライバシーポリシー（`docs/privacy-policy.html`、GitHub Pages で公開可能）
- [x] ストア掲載文の下書き（`store-assets/store-listing.md`）
- [x] ストア用アイコン 512px／フィーチャーグラフィック 1024×500（`store-assets/`）

---

## 1. 今日やること `[You]`（待ち時間が長いものを先に）

- [ ] **Google Play デベロッパーアカウント登録**（$25、本人確認で 1〜3 日かかる）
      https://play.google.com/console/signup
- [ ] **テスター集め開始**：個人アカウントは本番公開前に **12 人以上・14 日間** のクローズドテストが必須。
      ピックルボール仲間などに「テストに参加するので Google アカウントのメールアドレスを教えて」と声かけ
- [ ] **GitHub Pages を有効化**
      リポジトリ → Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / `/docs` → Save
      数分後に以下が開けることを確認：
      - https://foolproof-dev.github.io/pickle-board-android/
      - https://foolproof-dev.github.io/pickle-board-android/privacy-policy.html

---

## 2. 署名鍵の作成 `[You]`（5 分）

```bat
cd pickle-board-android
git pull
npm install
npm run android:keystore
```

- パスワードを 2 回入力 → `pickle-board-release.jks` と `android/keystore.properties` が生成される
- [ ] **`pickle-board-release.jks` とパスワードを 2 箇所以上にバックアップ**（USB メモリ・クラウドドライブ等）
      ⚠️ 紛失すると Play ストアのアプリを二度と更新できません

> Android Studio から `keytool` が見つからない場合は、環境変数 `JAVA_HOME` に
> `C:\Program Files\Android\Android Studio\jbr` を設定してから再実行してください。

---

## 3. リリースビルド `[You]`（10 分）

```bat
npm run android:release-aab
```

- [ ] `android/app/build/outputs/bundle/release/app-release.aab` が生成される
- [ ] 念のためリリース版 APK でも実機確認したい場合：
      `node scripts/gradlew.js assembleRelease` → `android/app/build/outputs/apk/release/app-release.apk` を実機にインストール

---

## 4. 実機での最終確認 `[You]`（30 分）

- [ ] アイコンがホーム画面に正しく表示される
- [ ] 起動時のスプラッシュが黒背景＋ロゴになっている
- [ ] ステータスバーと画面上部が重ならない（通常／得点盤モード／ルールモーダル）
- [ ] 1 ゲーム終了 → 結果画面 → 「Next Game」で広告が出ずに次ゲームへ
- [ ] 「Save / Share」で共有シートに画像が出る（LINE などに送れる）
- [ ] 「🔊 Announce Score」で英語読み上げが鳴る
- [ ] 画面回転・戻るボタン・バックグラウンド復帰でクラッシュしない
- [ ] 試合中に画面が消灯しない

---

## 5. Play Console でアプリを作成 `[You]`（1〜2 時間）

### 5-1. アプリの作成
- アプリ名：`pickle-board`（後から変更可）
- デフォルトの言語：日本語
- アプリ / ゲーム：**アプリ**
- 無料 / 有料：**無料**（有料→無料は可だが、無料→有料は不可）

### 5-2. ダッシュボード「アプリの設定」
| 項目 | 回答（初版・広告なし） |
|---|---|
| プライバシーポリシー | `https://foolproof-dev.github.io/pickle-board-android/privacy-policy.html` |
| アプリのアクセス | すべての機能が特別なアクセス権なしで利用可能 |
| 広告 | **いいえ、広告は含まれていません** |
| コンテンツのレーティング | アンケートに回答（カテゴリ：ユーティリティ／生産性 等 → すべて「いいえ」で全年齢） |
| ターゲット ユーザー | **18 歳以上**（子ども向けポリシーの対象外になり手続きが簡単） |
| ニュースアプリ | いいえ |
| COVID-19 接触確認アプリ | いいえ |
| データ セーフティ | **「ユーザーデータを収集または共有しない」**（結果画像は端末内処理・ユーザー操作による共有のみ） |
| 政府系アプリ | いいえ |
| 金融機能 | なし |
| 健康 | 該当なし |

### 5-3. ストアの掲載情報
`store-assets/store-listing.md` の内容を貼り付け
- [ ] アプリ名／簡単な説明／詳しい説明（日本語・英語）
- [ ] アプリアイコン：`store-assets/play-store-icon-512.png`
- [ ] フィーチャーグラフィック：`store-assets/feature-graphic-1024x500.png`
- [ ] スマートフォンのスクリーンショット 2 枚以上（撮り方は store-listing.md 参照）
- [ ] カテゴリ：スポーツ
- [ ] 連絡先メールアドレス

---

## 6. クローズドテスト（14 日間）`[You]`

1. 「テスト」→「クローズドテスト」→ トラックを作成（名前は `Closed test` のままで可）
2. 「テスター」タブ → メーリングリストを作成 → テスターのメールアドレスを登録
3. 「リリース」タブ → `app-release.aab` をアップロード → リリース名 `1.0 (1)` → 確認 → 公開
4. 表示される **オプトイン URL** をテスターに配布 → 各自「テスターになる」→ Play ストアからインストール
5. **12 人以上が 14 日間継続してオプトイン状態**であることが条件（インストール必須ではないが、実際に使ってもらうのが望ましい）
6. 14 日経過後、ダッシュボードに「製品版へのアクセスを申請」が表示される → アンケートに回答して申請

> この期間中にテスターからの指摘で修正する場合は、`versionCode` を +1 して AAB を再アップロードします。

---

## 7. 製品版リリース `[You]`

- [ ] 「製品版」→「新しいリリースを作成」→ 最新の AAB を選択（クローズドテストと同じでよい）
- [ ] 国 / 地域：日本（＋必要なら全世界）
- [ ] 審査に送信 → 初回は数時間〜7 日
- [ ] 公開されたら `docs/index.html` の `PLAY_URL` にストア URL を設定して push（ランディングページのボタンが有効になる）

---

## 8. 公開後（広告を有効にするとき）

README「広告の ON / OFF スイッチ」の手順どおり：

1. AdMob 登録 → 本番 ID を `src/ads.js` と `strings.xml` に設定
2. `.env` → `REACT_APP_ADS_ENABLED=true`
3. `versionCode` +1 → `npm run android:release-aab`
4. Play Console「広告」を **「はい」**、データセーフティに広告 ID 収集を追加 → アップデートを公開
