#!/usr/bin/env node
/**
 * リリース署名鍵 (keystore) を対話的に作成し、android/keystore.properties を生成する。
 * 使い方: npm run android:keystore
 *
 * Windows / macOS / Linux 共通。keytool は JDK (または Android Studio 同梱の JBR) に含まれる。
 * 生成されるファイル:
 *   - pickle-board-release.jks   （リポジトリ直下。絶対に紛失・公開しないこと）
 *   - android/keystore.properties（パスワードを含む。Git 管理外）
 */
const { spawnSync } = require('child_process');
const readline = require('readline');
const path = require('path');
const fs = require('fs');

const root = path.join(__dirname, '..');
const jksPath = path.join(root, 'pickle-board-release.jks');
const propsPath = path.join(root, 'android', 'keystore.properties');
const alias = 'pickle-board';

function findKeytool() {
  const isWin = process.platform === 'win32';
  const exe = isWin ? 'keytool.exe' : 'keytool';
  const candidates = [];
  if (process.env.JAVA_HOME) candidates.push(path.join(process.env.JAVA_HOME, 'bin', exe));
  if (isWin) {
    candidates.push('C:\\Program Files\\Android\\Android Studio\\bin\\..\\jbr\\bin\\keytool.exe');
    candidates.push('C:\\Program Files\\Android\\Android Studio\\jbr\\bin\\keytool.exe');
  } else if (process.platform === 'darwin') {
    candidates.push('/Applications/Android Studio.app/Contents/jbr/Contents/Home/bin/keytool');
  }
  for (const c of candidates) if (fs.existsSync(c)) return c;
  return 'keytool'; // PATH 上にあることを期待
}

function ask(rl, q, hidden = false) {
  return new Promise((resolve) => {
    if (!hidden) return rl.question(q, resolve);
    // パスワード入力は画面に出さない
    const stdin = process.openStdin();
    process.stdout.write(q);
    let value = '';
    const onData = (ch) => {
      ch = String(ch);
      if (ch === '\n' || ch === '\r' || ch === '\u0004') {
        stdin.removeListener('data', onData);
        process.stdout.write('\n');
        resolve(value);
      } else if (ch === '\u0003') {
        process.exit(1);
      } else if (ch === '\u007f' || ch === '\b') {
        value = value.slice(0, -1);
      } else {
        value += ch;
      }
    };
    process.stdin.setRawMode && process.stdin.setRawMode(true);
    stdin.on('data', onData);
  });
}

(async () => {
  if (fs.existsSync(jksPath)) {
    console.error(`既に鍵が存在します: ${jksPath}\n上書きすると Play ストアでアプリを更新できなくなります。中止します。`);
    process.exit(1);
  }

  console.log('=== pickle-board リリース署名鍵の作成 ===');
  console.log('※ ここで入力したパスワードと生成される .jks ファイルは絶対に紛失しないでください。');
  console.log('   紛失すると Play ストアのアプリを二度と更新できなくなります。\n');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const pw1 = await ask(rl, 'キーストアのパスワード (6文字以上): ', true);
  if (!pw1 || pw1.length < 6) { console.error('6文字以上にしてください'); process.exit(1); }
  const pw2 = await ask(rl, '確認のためもう一度: ', true);
  if (pw1 !== pw2) { console.error('パスワードが一致しません'); process.exit(1); }
  process.stdin.setRawMode && process.stdin.setRawMode(false);
  const name = (await ask(rl, '氏名または組織名 (例: foolproof-dev): ')) || 'foolproof-dev';
  rl.close();

  const dname = `CN=${name}, OU=pickle-board, O=${name}, C=JP`;
  const args = [
    '-genkeypair', '-v',
    '-keystore', jksPath,
    '-alias', alias,
    '-keyalg', 'RSA', '-keysize', '2048',
    '-validity', '10000',
    '-storepass', pw1, '-keypass', pw1,
    '-dname', dname,
  ];
  const keytool = findKeytool();
  console.log(`\nkeytool: ${keytool}`);
  const r = spawnSync(keytool, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.status !== 0) {
    console.error('\nkeytool の実行に失敗しました。JDK または Android Studio がインストールされているか、JAVA_HOME を確認してください。');
    process.exit(r.status || 1);
  }

  const props = [
    '# 自動生成: npm run android:keystore',
    '# このファイルと .jks は Git 管理外です。バックアップを忘れずに。',
    'storeFile=../pickle-board-release.jks',
    `storePassword=${pw1}`,
    `keyAlias=${alias}`,
    `keyPassword=${pw1}`,
    '',
  ].join('\n');
  fs.writeFileSync(propsPath, props, 'utf8');

  console.log('\n✅ 完了');
  console.log(`  鍵ファイル : ${jksPath}`);
  console.log(`  設定ファイル: ${propsPath}`);
  console.log('\n次のステップ: npm run android:release-aab');
  console.log('  → android/app/build/outputs/bundle/release/app-release.aab が生成されます');
  console.log('\n⚠️ pickle-board-release.jks とパスワードを安全な場所（複数）にバックアップしてください。');
})();
