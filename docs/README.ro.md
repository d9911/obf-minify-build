<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <b>Română</b> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">Pregătește un site static pentru publicare: comprimă HTML, CSS și JavaScript, dă fiecărui fișier un nume cu hash și corectează toate legăturile. O singură comandă, fără dependențe.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=ro"><b>Încearcă în browser</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Pachet npm</a> · <a href="GUIDE.md">Ghid</a> · <a href="../CHANGELOG.md">Modificări</a> · <a href="https://d9911.org/">Site-ul autorului</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="Comanda construiește un site mic, fișierele primesc nume cu hash, iar codul devine mai scurt"></p>

## ✨ Ce poate face

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Comprimă</h3>elimină comentariile și spațiile din HTML, CSS și JavaScript, inclusiv din codul din pagină</td>
<td width="33%" valign="top"><h3>🔗 Hash și legături</h3><code>app.js</code> devine <code>app.90dc6c31.js</code>, iar legăturile din HTML, CSS, importuri și manifestul web sunt corectate</td>
<td width="33%" valign="top"><h3>♻️ Cache de încredere</h3>când se schimbă un fișier, și cele care îl folosesc primesc nume noi, iar browserul nu amestecă niciodată versiunile</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 Previzualizare locală</h3><code>--serve</code> arată site-ul gata la o adresă locală și îl construiește din nou când schimbi un fișier</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>compilează fișierele <code>.ts</code> dacă TypeScript este instalat în proiectul tău</td>
<td width="33%" valign="top"><h3>🛟 Prudent</h3>codul pe care nu îl poate citi în siguranță rămâne neschimbat, iar tu vezi un avertisment</td>
</tr>
</table>

## 🚀 Pornire rapidă

Ai nevoie de Node.js 18 sau mai nou. Site-ul este în dosarul <code>src</code>, iar rezultatul ajunge în <code>dist</code>:

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

Pentru folosirea zilnică, adaugă comanda în <code>package.json</code>:

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## 🎛️ Opțiuni

| Opțiune | Ce face |
|---|---|
| <code>--src &lt;dir&gt;</code> | dosarul cu fișierele sursă, implicit <code>src</code> |
| <code>--out &lt;dir&gt;</code> | dosarul pentru rezultat, implicit <code>build</code>; <b>este șters și creat din nou la fiecare construire</b> |
| <code>--watch</code> | construiește din nou după fiecare modificare |
| <code>--serve</code> | arată site-ul gata în browser și îl construiește din nou după fiecare modificare |
| <code>--port &lt;number&gt;</code> | portul pentru <code>--serve</code>, implicit <code>8080</code> |
| <code>--inline-css</code> | pune stilurile locale în HTML |
| <code>--inline-js</code> | pune scripturile locale în HTML |
| <code>--inline-all</code> | ambele odată |
| <code>--generate-index</code> | creează un <code>index.html</code> simplu dacă nu există HTML |
| <code>--no-hash</code> | păstrează toate numele; necesar pentru site-uri cu service worker |
| <code>--no-hash-for &lt;list&gt;</code> | păstrează numele fișierelor a căror cale conține unul dintre cuvinte, de exemplu <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | doar comprimă JavaScript, fără codificare și redenumire |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | la fel pentru fișierele a căror cale conține unul dintre cuvinte, de exemplu <code>vendor,jquery</code> |
| <code>--version, --help</code> | versiune și ajutor |

## 🧩 Din propriul cod

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Mai multe opțiuni, limite și răspunsuri la erori frecvente: <a href="GUIDE.md">ghid</a> (în engleză).

## 📉 Cu cât se micșorează

Măsurat cu versiunea 0.0.5 pe fișiere din npm, înainte de gzip:

| Fișier | Înainte | <code>--skip-obfuscation</code> | Implicit |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Șirurile codificate ocupă mai mult loc. Un site cu mult text poate chiar să crească. Dacă dimensiunea contează mai mult decât obfuscarea, folosește <code>--skip-obfuscation</code>.

## 📌 Bine de știut

- Obfuscarea doar face codul mai greu de citit. Nu îl protejează: nu păstra niciodată parole sau chei într-un site.
- Primesc hash fișierele CSS, JS, PNG, JPG, GIF, SVG și WebP. Căile scrise ca text obișnuit, precum <code>fetch('img/a.png')</code> sau <code>new Worker('w.js')</code>, nu sunt schimbate, deci acele fișiere nu vor fi găsite. Construirea te avertizează; <code>--no-hash-for</code> păstrează aceste nume, iar un site cu service worker are nevoie de <code>--no-hash</code>. JSON, fonturile și celelalte fișiere își păstrează numele.
- TypeScript este compilat fără verificarea tipurilor; pentru asta folosește <code>tsc --noEmit</code>. <code>.tsx</code> nu este acceptat, iar importurile trebuie să se termine în <code>.js</code>.
- Fișierele cu <code>eval</code>, <code>with</code> sau decoratori sunt publicate necomprimate, cu un avertisment.

## 🛠️ Dezvoltare

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | exemplul din <code>examples/task-list</code> la o adresă locală |
| `npm test` | testele motorului |
| `npm run test:e2e` | o aplicație construită, într-un browser real; rulează o dată <code>npx playwright install chromium</code> |
| `npm run lint` | stilul codului |

## 🧪 Tehnologii și licențe

| Unealtă | Ce face aici | Licență |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | compilează fișierele <code>.ts</code> și verifică tipurile; se instalează doar dacă ai nevoie | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | deschide exemplul construit într-un browser real | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | verifică JavaScript-ul proiectului | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | verifică CSS-ul | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | verifică HTML-ul | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | construiește din nou pagina proiectului în timpul editării | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | textul paginii proiectului | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | codul de pe pagina proiectului | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

Pachetul npm conține doar cod propriu. Uneltele sunt necesare numai pentru dezvoltare, iar fonturile sunt folosite numai pe pagina proiectului; licențele lor sunt în <a href="../src/fonts">src/fonts</a>.

## ⚖️ Autor și licență

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. Proiectul este distribuit sub <a href="../LICENSE">GNU GPL v3</a>.

<a href="../LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
