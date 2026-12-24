<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <b>한국어</b> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">정적 사이트를 배포용으로 빌드합니다. HTML, CSS, JavaScript를 압축하고, 파일마다 해시가 붙은 이름을 주고, 모든 링크를 고칩니다. 명령 하나, 의존성 없음.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=ko"><b>브라우저에서 사용해 보기</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">npm 패키지</a> · <a href="API.md">API</a> · <a href="EXAMPLES.md">예제</a> · <a href="../CHANGELOG.md">변경 기록</a> · <a href="https://d9911.org/">제작자 사이트</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="명령이 작은 사이트를 빌드하고, 파일 이름에 해시가 붙고, 코드가 짧아지는 모습"></p>

## 할 수 있는 일

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ 압축</h3>HTML, CSS, JavaScript와 페이지 안의 코드에서 주석과 공백을 제거합니다</td>
<td width="33%" valign="top"><h3>🔗 해시와 링크</h3><code>app.js</code>가 <code>app.90dc6c31.js</code>가 되고, HTML, CSS, import, 웹 매니페스트의 링크도 함께 바뀝니다</td>
<td width="33%" valign="top"><h3>♻️ 믿을 수 있는 캐시</h3>파일이 바뀌면 그 파일을 사용하는 파일의 이름도 바뀌므로 브라우저에서 버전이 섞이지 않습니다</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 가벼운 난독화</h3>문자열을 인코딩하고 지역 이름을 줄입니다</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>프로젝트에 TypeScript가 설치되어 있으면 <code>.ts</code> 파일을 컴파일합니다</td>
<td width="33%" valign="top"><h3>📄 파일 하나로</h3>원하면 CSS와 JavaScript를 HTML 안에 넣습니다</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 신중함</h3>안전하게 읽을 수 없는 코드는 그대로 두고 경고를 보여 줍니다</td>
<td width="33%" valign="top"><h3>📦 의존성 없음</h3>패키지 하나만 설치되며 Node.js만 있으면 됩니다</td>
<td width="33%" valign="top"><h3>🧰 명령과 API</h3>터미널, npm 스크립트, 직접 작성한 코드에서 사용할 수 있습니다</td>
</tr>
</table>

## 빠른 시작

Node.js 18 이상이 필요합니다. 사이트는 <code>src</code> 폴더에 있고, 결과는 <code>dist</code>에 저장됩니다:

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

자주 사용한다면 <code>package.json</code>에 명령을 추가하세요:

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## 전과 후

위 명령의 실제 결과입니다:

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

## 옵션

| 옵션 | 하는 일 |
|---|---|
| <code>--src &lt;dir&gt;</code> | 소스 파일 폴더, 기본값 <code>src</code> |
| <code>--out &lt;dir&gt;</code> | 결과 폴더, 기본값 <code>build</code>. <b>빌드할 때마다 삭제되고 새로 만들어집니다</b> |
| <code>--inline-css</code> | 로컬 스타일을 HTML 안에 넣기 |
| <code>--inline-js</code> | 로컬 스크립트를 HTML 안에 넣기 |
| <code>--inline-all</code> | 둘 다 넣기 |
| <code>--generate-index</code> | HTML이 없으면 간단한 <code>index.html</code> 만들기 |
| <code>--no-hash</code> | 모든 파일 이름 유지. 서비스 워커가 있는 사이트에 필요합니다 |
| <code>--no-hash-for &lt;list&gt;</code> | 경로에 지정한 단어가 들어 있는 파일의 이름 유지, 예: <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | JavaScript를 압축만 하고 인코딩과 이름 변경은 하지 않기 |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | 경로에 지정한 단어가 들어 있는 파일에만 같은 방식 적용, 예: <code>vendor,jquery</code> |
| <code>--version, --help</code> | 버전과 도움말 |

## 코드에서 사용하기

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

모든 옵션은 <a href="API.md">API 설명</a>(영어)에 있습니다.

## 설정

일부 기능을 끄려면 <code>package.json</code> 옆에 <code>obfuscator.json</code>을 두세요. 기본값은 모두 켜짐입니다:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## 얼마나 작아지나

npm 파일을 0.0.5 버전으로 측정했습니다(gzip 적용 전):

| 파일 | 이전 | <code>--skip-obfuscation</code> | 기본값 |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

인코딩된 문자열은 공간을 더 차지합니다. 텍스트가 많은 사이트는 오히려 커질 수도 있습니다. 난독화보다 크기가 중요하면 <code>--skip-obfuscation</code>을 사용하세요.

## 알아 두세요

- 난독화는 코드를 읽기 어렵게 할 뿐 보호하지는 않습니다. 사이트에 비밀번호나 키를 절대 넣지 마세요.
- 해시 이름은 CSS, JS, PNG, JPG, GIF, SVG, WebP 파일에 붙습니다. <code>fetch('img/a.png')</code>나 <code>new Worker('w.js')</code>처럼 일반 문자열로 쓴 경로는 바뀌지 않으므로 그런 파일은 찾을 수 없게 됩니다. 빌드할 때 경고가 표시됩니다. <code>--no-hash-for</code>는 그 이름을 유지하고, 서비스 워커가 있는 사이트에는 <code>--no-hash</code>가 필요합니다. JSON, 글꼴 등 다른 파일은 이름이 그대로입니다.
- TypeScript는 타입 검사 없이 컴파일됩니다. 검사는 <code>tsc --noEmit</code>으로 하세요. <code>.tsx</code>는 지원하지 않으며, import 경로는 <code>.js</code>로 끝나야 합니다.
- <code>eval</code>, <code>with</code>, 데코레이터가 있는 파일은 압축하지 않고 경고와 함께 그대로 내보냅니다.

## 개발

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | 엔진 테스트 |
| `npm run test:e2e` | 빌드한 앱을 실제 브라우저에서 확인. 처음 한 번 <code>npx playwright install chromium</code> 실행 |
| `npm run lint` | 코드 스타일 |
| `npm run build` | <code>src/</code>의 데모 페이지 빌드 |

검사에 대한 자세한 내용: <a href="TESTING.md">docs/TESTING.md</a>. 문제가 있을 때: <a href="TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a>(영어).

## 구조

```text
bin/              명령
lib/              엔진: build()와 빌드 단계
lib/transform/    HTML, CSS, JavaScript 압축
src/, tools/      데모 페이지
test/             테스트
docs/             문서, 이 페이지의 번역, 보관 자료
.github/          push할 때마다 실행되는 검사
```

## 제작자와 라이선스

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. 이 프로젝트는 <a href="../LICENSE">GNU GPL v3</a>로 배포됩니다.

문제를 찾으셨나요? <a href="https://github.com/d9911/obf-minify-build/issues">알려 주세요</a>.
