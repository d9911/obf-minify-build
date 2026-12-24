<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <b>한국어</b> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">정적 사이트를 배포용으로 빌드합니다. HTML, CSS, JavaScript를 압축하고, 파일마다 해시가 붙은 이름을 주고, 모든 링크를 고칩니다. 명령 하나, 의존성 없음.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=ko"><b>브라우저에서 사용해 보기</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">npm 패키지</a> · <a href="GUIDE.md">안내서</a> · <a href="../CHANGELOG.md">변경 기록</a> · <a href="https://d9911.org/">제작자 사이트</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="명령이 작은 사이트를 빌드하고, 파일 이름에 해시가 붙고, 코드가 짧아지는 모습"></p>

## ✨ 할 수 있는 일

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ 압축</h3>HTML, CSS, JavaScript와 페이지 안의 코드에서 주석과 공백을 제거합니다</td>
<td width="33%" valign="top"><h3>🔗 해시와 링크</h3><code>app.js</code>가 <code>app.90dc6c31.js</code>가 되고, HTML, CSS, import, 웹 매니페스트의 링크도 함께 바뀝니다</td>
<td width="33%" valign="top"><h3>♻️ 믿을 수 있는 캐시</h3>파일이 바뀌면 그 파일을 사용하는 파일의 이름도 바뀌므로 브라우저에서 버전이 섞이지 않습니다</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 로컬 미리 보기</h3><code>--serve</code>는 완성된 사이트를 로컬 주소에서 보여 주고, 파일을 바꾸면 다시 빌드합니다</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>프로젝트에 TypeScript가 설치되어 있으면 <code>.ts</code> 파일을 컴파일합니다</td>
<td width="33%" valign="top"><h3>🛟 신중함</h3>안전하게 읽을 수 없는 코드는 그대로 두고 경고를 보여 줍니다</td>
</tr>
</table>

## 🚀 빠른 시작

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

## 🎛️ 옵션

| 옵션 | 하는 일 |
|---|---|
| <code>--src &lt;dir&gt;</code> | 소스 파일 폴더, 기본값 <code>src</code> |
| <code>--out &lt;dir&gt;</code> | 결과 폴더, 기본값 <code>build</code>. <b>빌드할 때마다 삭제되고 새로 만들어집니다</b> |
| <code>--watch</code> | 변경할 때마다 다시 빌드 |
| <code>--serve</code> | 완성된 사이트를 브라우저에서 보여 주고 변경할 때마다 다시 빌드 |
| <code>--port &lt;number&gt;</code> | <code>--serve</code>의 포트, 기본값 <code>8080</code> |
| <code>--inline-css</code> | 로컬 스타일을 HTML 안에 넣기 |
| <code>--inline-js</code> | 로컬 스크립트를 HTML 안에 넣기 |
| <code>--inline-all</code> | 둘 다 넣기 |
| <code>--generate-index</code> | HTML이 없으면 간단한 <code>index.html</code> 만들기 |
| <code>--no-hash</code> | 모든 파일 이름 유지. 서비스 워커가 있는 사이트에 필요합니다 |
| <code>--no-hash-for &lt;list&gt;</code> | 경로에 지정한 단어가 들어 있는 파일의 이름 유지, 예: <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | JavaScript를 압축만 하고 인코딩과 이름 변경은 하지 않기 |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | 경로에 지정한 단어가 들어 있는 파일에만 같은 방식 적용, 예: <code>vendor,jquery</code> |
| <code>--version, --help</code> | 버전과 도움말 |

## 🧩 코드에서 사용하기

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

다른 옵션, 제한 사항, 흔한 오류의 해결 방법은 <a href="GUIDE.md">안내서</a>(영어)에 있습니다.

## 📉 얼마나 작아지나

npm 파일을 0.0.5 버전으로 측정했습니다(gzip 적용 전):

| 파일 | 이전 | <code>--skip-obfuscation</code> | 기본값 |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

인코딩된 문자열은 공간을 더 차지합니다. 텍스트가 많은 사이트는 오히려 커질 수도 있습니다. 난독화보다 크기가 중요하면 <code>--skip-obfuscation</code>을 사용하세요.

## 📌 알아 두세요

- 난독화는 코드를 읽기 어렵게 할 뿐 보호하지는 않습니다. 사이트에 비밀번호나 키를 절대 넣지 마세요.
- 해시 이름은 CSS, JS, PNG, JPG, GIF, SVG, WebP 파일에 붙습니다. <code>fetch('img/a.png')</code>나 <code>new Worker('w.js')</code>처럼 일반 문자열로 쓴 경로는 바뀌지 않으므로 그런 파일은 찾을 수 없게 됩니다. 빌드할 때 경고가 표시됩니다. <code>--no-hash-for</code>는 그 이름을 유지하고, 서비스 워커가 있는 사이트에는 <code>--no-hash</code>가 필요합니다. JSON, 글꼴 등 다른 파일은 이름이 그대로입니다.
- TypeScript는 타입 검사 없이 컴파일됩니다. 검사는 <code>tsc --noEmit</code>으로 하세요. <code>.tsx</code>는 지원하지 않으며, import 경로는 <code>.js</code>로 끝나야 합니다.
- <code>eval</code>, <code>with</code>, 데코레이터가 있는 파일은 압축하지 않고 경고와 함께 그대로 내보냅니다.

## 🛠️ 개발

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | <code>examples/task-list</code> 예제를 로컬 주소에서 보기 |
| `npm test` | 엔진 테스트 |
| `npm run test:e2e` | 빌드한 앱을 실제 브라우저에서 확인. 처음 한 번 <code>npx playwright install chromium</code> 실행 |
| `npm run lint` | 코드 스타일 |

## 🧪 기술과 라이선스

| 도구 | 여기서 하는 일 | 라이선스 |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | <code>.ts</code> 파일을 컴파일하고 타입을 검사. 필요할 때만 설치 | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | 빌드한 예제를 실제 브라우저에서 열기 | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | 프로젝트의 JavaScript 검사 | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | CSS 검사 | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | HTML 검사 | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | 프로젝트 페이지를 편집하는 동안 다시 빌드 | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | 프로젝트 페이지의 글꼴 | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | 프로젝트 페이지의 코드 글꼴 | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

npm 패키지에는 자체 코드만 들어 있습니다. 위 도구는 개발할 때만 필요하고, 글꼴은 프로젝트 페이지에서만 사용합니다. 글꼴 라이선스 전문은 <a href="../src/fonts">src/fonts</a>에 있습니다.

## ⚖️ 제작자와 라이선스

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. 이 프로젝트는 <a href="../LICENSE">GNU GPL v3</a>로 배포됩니다.

<a href="../LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
