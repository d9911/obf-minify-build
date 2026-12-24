<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <b>日本語</b> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">静的サイトを公開用にビルドします。HTML、CSS、JavaScript を圧縮し、各ファイルにハッシュ付きの名前を付け、すべてのリンクを直します。コマンド 1 つ、依存パッケージなし。</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=ja"><b>ブラウザーで試す</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">npm パッケージ</a> · <a href="API.md">API</a> · <a href="EXAMPLES.md">使用例</a> · <a href="../CHANGELOG.md">変更履歴</a> · <a href="https://d9911.org/">作者のサイト</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="コマンドが小さなサイトをビルドし、ファイル名にハッシュが付き、コードが短くなる様子"></p>

## できること

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ 圧縮</h3>HTML、CSS、JavaScript とページ内のコードからコメントと空白を取り除きます</td>
<td width="33%" valign="top"><h3>🔗 ハッシュとリンク</h3><code>app.js</code> は <code>app.90dc6c31.js</code> になり、HTML、CSS、import、Web マニフェストのリンクも書き換わります</td>
<td width="33%" valign="top"><h3>♻️ 確かなキャッシュ</h3>ファイルが変わると、それを使うファイルの名前も変わるため、ブラウザーで版が混ざりません</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 軽い難読化</h3>文字列をエンコードし、ローカルの名前を短くします</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>プロジェクトに TypeScript があれば <code>.ts</code> ファイルをコンパイルします</td>
<td width="33%" valign="top"><h3>📄 1 ファイルに</h3>必要なら CSS と JavaScript を HTML の中に入れます</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 慎重</h3>安全に読み取れないコードはそのまま残し、警告を表示します</td>
<td width="33%" valign="top"><h3>📦 依存なし</h3>入るパッケージは 1 つだけで、必要なのは Node.js だけです</td>
<td width="33%" valign="top"><h3>🧰 コマンドと API</h3>ターミナル、npm スクリプト、自分のコードから使えます</td>
</tr>
</table>

## クイックスタート

Node.js 18 以降が必要です。サイトは <code>src</code> フォルダーに置き、結果は <code>dist</code> に入ります。

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

普段使うなら、コマンドを <code>package.json</code> に追加します。

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## ビルド前と後

上のコマンドの実際の結果です。

```js
// src/js/app.js
import { price } from './price.js';

// Adds the tax to the price
function withTax(amount) {
  const tax = amount * 0.21;
  return amount + tax;
}

document.querySelector('#total').textContent = withTax(price);
```

```js
// dist/js/app.90dc6c31.js
import{price}from'./price.a718d43f.js';function withTax(_a){const _b=_a*0.21;return _a+_b;}
document.querySelector('\x23\x74\x6f\x74\x61\x6c').textContent=withTax(price);
```

## オプション

| オプション | 働き |
|---|---|
| <code>--src &lt;dir&gt;</code> | ソースのフォルダー。既定は <code>src</code> |
| <code>--out &lt;dir&gt;</code> | 結果のフォルダー。既定は <code>build</code>。<b>ビルドのたびに削除して作り直します</b> |
| <code>--inline-css</code> | ローカルのスタイルを HTML に入れる |
| <code>--inline-js</code> | ローカルのスクリプトを HTML に入れる |
| <code>--inline-all</code> | 両方を入れる |
| <code>--generate-index</code> | HTML がないとき、簡単な <code>index.html</code> を作る |
| <code>--no-hash</code> | すべてのファイル名を保つ。Service Worker のあるサイトで必要 |
| <code>--no-hash-for &lt;list&gt;</code> | パスに指定した語を含むファイルの名前を保つ。例: <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | JavaScript の圧縮だけを行い、エンコードと名前の変更をしない |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | パスに指定した語を含むファイルだけ同じ扱いにする。例: <code>vendor,jquery</code> |
| <code>--version, --help</code> | バージョンとヘルプ |

## 自分のコードから使う

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

すべてのオプションは <a href="API.md">API の説明</a>(英語)にあります。

## 設定

一部の処理を止めたいときは、<code>package.json</code> の隣に <code>obfuscator.json</code> を置きます。既定ではすべて有効です。

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## どれだけ小さくなるか

npm のファイルをバージョン 0.0.5 で測定しました(gzip 前)。

| ファイル | 前 | <code>--skip-obfuscation</code> | 既定 |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

エンコードした文字列はサイズが増えます。文章の多いサイトでは、かえって大きくなることもあります。難読化よりサイズを優先するなら <code>--skip-obfuscation</code> を使ってください。

## 知っておくこと

- 難読化はコードを読みにくくするだけで、保護にはなりません。サイトにパスワードや鍵を置かないでください。
- ハッシュ付きの名前になるのは CSS、JS、PNG、JPG、GIF、SVG、WebP です。<code>fetch('img/a.png')</code> や <code>new Worker('w.js')</code> のように普通の文字列で書いたパスは書き換わらないため、そのファイルは見つからなくなります。ビルド時に警告が出ます。<code>--no-hash-for</code> で名前を保てます。Service Worker のあるサイトでは <code>--no-hash</code> が必要です。JSON、フォントなどのファイル名は変わりません。
- TypeScript は型検査なしでコンパイルします。検査には <code>tsc --noEmit</code> を使ってください。<code>.tsx</code> には対応せず、import のパスは <code>.js</code> で終わる必要があります。
- <code>eval</code>、<code>with</code>、デコレーターを含むファイルは圧縮せず、警告を出してそのまま出力します。

## 開発

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | エンジンのテスト |
| `npm run test:e2e` | ビルドしたアプリを実際のブラウザーで確認。最初に一度 <code>npx playwright install chromium</code> を実行 |
| `npm run lint` | コードスタイル |
| `npm run build` | <code>src/</code> のデモページをビルド |

検査の詳細: <a href="TESTING.md">docs/TESTING.md</a>。うまく動かないとき: <a href="TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a>(英語)。

## 構成

```text
bin/              コマンド
lib/              エンジン: build() とビルドの各段階
lib/transform/    HTML、CSS、JavaScript の圧縮
src/, tools/      デモページ
test/             テスト
docs/             ドキュメント、このページの翻訳、アーカイブ
.github/          push ごとの検査
```

## 作者とライセンス

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. このプロジェクトは <a href="../LICENSE">GNU GPL v3</a> で配布しています。

問題を見つけたら<a href="https://github.com/d9911/obf-minify-build/issues">お知らせください</a>。
