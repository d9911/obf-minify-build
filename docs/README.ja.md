<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <b>日本語</b> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">静的サイトを公開用にビルドします。HTML、CSS、JavaScript を圧縮し、各ファイルにハッシュ付きの名前を付け、すべてのリンクを直します。コマンド 1 つ、依存パッケージなし。</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=ja"><b>ブラウザーで試す</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">npm パッケージ</a> · <a href="GUIDE.md">ガイド</a> · <a href="../CHANGELOG.md">変更履歴</a> · <a href="https://d9911.org/">作者のサイト</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="コマンドが小さなサイトをビルドし、ファイル名にハッシュが付き、コードが短くなる様子"></p>

## ✨ できること

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ 圧縮</h3>HTML、CSS、JavaScript とページ内のコードからコメントと空白を取り除きます</td>
<td width="33%" valign="top"><h3>🔗 ハッシュとリンク</h3><code>app.js</code> は <code>app.90dc6c31.js</code> になり、HTML、CSS、import、Web マニフェストのリンクも書き換わります</td>
<td width="33%" valign="top"><h3>♻️ 確かなキャッシュ</h3>ファイルが変わると、それを使うファイルの名前も変わるため、ブラウザーで版が混ざりません</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 ローカルで確認</h3><code>--serve</code> は完成したサイトをローカルのアドレスで表示し、ファイルを変えるとビルドし直します</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>プロジェクトに TypeScript があれば <code>.ts</code> ファイルをコンパイルします</td>
<td width="33%" valign="top"><h3>🛟 慎重</h3>安全に読み取れないコードはそのまま残し、警告を表示します</td>
</tr>
</table>

## 🚀 クイックスタート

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

## 🎛️ オプション

| オプション | 働き |
|---|---|
| <code>--src &lt;dir&gt;</code> | ソースのフォルダー。既定は <code>src</code> |
| <code>--out &lt;dir&gt;</code> | 結果のフォルダー。既定は <code>build</code>。<b>ビルドのたびに削除して作り直します</b> |
| <code>--watch</code> | 変更のたびにビルドし直す |
| <code>--serve</code> | 完成したサイトをブラウザーに表示し、変更のたびにビルドし直す |
| <code>--port &lt;number&gt;</code> | <code>--serve</code> のポート。既定は <code>8080</code> |
| <code>--inline-css</code> | ローカルのスタイルを HTML に入れる |
| <code>--inline-js</code> | ローカルのスクリプトを HTML に入れる |
| <code>--inline-all</code> | 両方を入れる |
| <code>--generate-index</code> | HTML がないとき、簡単な <code>index.html</code> を作る |
| <code>--no-hash</code> | すべてのファイル名を保つ。Service Worker のあるサイトで必要 |
| <code>--no-hash-for &lt;list&gt;</code> | パスに指定した語を含むファイルの名前を保つ。例: <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | JavaScript の圧縮だけを行い、エンコードと名前の変更をしない |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | パスに指定した語を含むファイルだけ同じ扱いにする。例: <code>vendor,jquery</code> |
| <code>--version, --help</code> | バージョンとヘルプ |

## 🧩 自分のコードから使う

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

その他のオプション、制限、よくあるエラーの対処法は<a href="GUIDE.md">ガイド</a>(英語)にあります。

## 📉 どれだけ小さくなるか

npm のファイルをバージョン 0.0.5 で測定しました(gzip 前)。

| ファイル | 前 | <code>--skip-obfuscation</code> | 既定 |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

エンコードした文字列はサイズが増えます。文章の多いサイトでは、かえって大きくなることもあります。難読化よりサイズを優先するなら <code>--skip-obfuscation</code> を使ってください。

## 📌 知っておくこと

- 難読化はコードを読みにくくするだけで、保護にはなりません。サイトにパスワードや鍵を置かないでください。
- ハッシュ付きの名前になるのは CSS、JS、PNG、JPG、GIF、SVG、WebP です。<code>fetch('img/a.png')</code> や <code>new Worker('w.js')</code> のように普通の文字列で書いたパスは書き換わらないため、そのファイルは見つからなくなります。ビルド時に警告が出ます。<code>--no-hash-for</code> で名前を保てます。Service Worker のあるサイトでは <code>--no-hash</code> が必要です。JSON、フォントなどのファイル名は変わりません。
- TypeScript は型検査なしでコンパイルします。検査には <code>tsc --noEmit</code> を使ってください。<code>.tsx</code> には対応せず、import のパスは <code>.js</code> で終わる必要があります。
- <code>eval</code>、<code>with</code>、デコレーターを含むファイルは圧縮せず、警告を出してそのまま出力します。

## 🛠️ 開発

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | <code>examples/task-list</code> の例をローカルのアドレスで表示 |
| `npm test` | エンジンのテスト |
| `npm run test:e2e` | ビルドしたアプリを実際のブラウザーで確認。最初に一度 <code>npx playwright install chromium</code> を実行 |
| `npm run lint` | コードスタイル |

## 🧪 使用技術とライセンス

| ツール | ここでの役割 | ライセンス |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | <code>.ts</code> ファイルのコンパイルと型検査。必要なときだけインストール | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | ビルドした例を実際のブラウザーで開く | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | プロジェクトの JavaScript を検査 | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | CSS を検査 | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | HTML を検査 | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | 編集中にプロジェクトのページをビルドし直す | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | プロジェクトのページの本文 | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | プロジェクトのページのコード | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

npm パッケージに入っているのは自前のコードだけです。上のツールは開発時にだけ必要で、フォントはプロジェクトのページでだけ使います。フォントのライセンス全文は <a href="../src/fonts">src/fonts</a> にあります。

## ⚖️ 作者とライセンス

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. このプロジェクトは <a href="../LICENSE">GNU GPL v3</a> で配布しています。

<a href="../LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
