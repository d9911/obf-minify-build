<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <b>Română</b> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">Pregătește un site static pentru publicare: comprimă HTML, CSS și JavaScript, dă fiecărui fișier un nume cu hash și corectează toate legăturile. O singură comandă, fără dependențe.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=ro"><b>Încearcă în browser</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Pachet npm</a> · <a href="API.md">API</a> · <a href="EXAMPLES.md">Exemple</a> · <a href="../CHANGELOG.md">Modificări</a> · <a href="https://d9911.org/">Site-ul autorului</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="Comanda construiește un site mic, fișierele primesc nume cu hash, iar codul devine mai scurt"></p>

## Ce poate face

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Comprimă</h3>elimină comentariile și spațiile din HTML, CSS și JavaScript, inclusiv din codul din pagină</td>
<td width="33%" valign="top"><h3>🔗 Hash și legături</h3><code>app.js</code> devine <code>app.90dc6c31.js</code>, iar legăturile din HTML, CSS, importuri și manifestul web sunt corectate</td>
<td width="33%" valign="top"><h3>♻️ Cache de încredere</h3>când se schimbă un fișier, și cele care îl folosesc primesc nume noi, iar browserul nu amestecă niciodată versiunile</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 Obfuscare ușoară</h3>codifică șirurile de text și scurtează numele locale</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>compilează fișierele <code>.ts</code> dacă TypeScript este instalat în proiectul tău</td>
<td width="33%" valign="top"><h3>📄 Un singur fișier</h3>pune CSS și JavaScript în HTML atunci când ceri</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 Prudent</h3>codul pe care nu îl poate citi în siguranță rămâne neschimbat, iar tu vezi un avertisment</td>
<td width="33%" valign="top"><h3>📦 Fără dependențe</h3>instalează un singur pachet, care are nevoie doar de Node.js</td>
<td width="33%" valign="top"><h3>🧰 Comandă și API</h3>merge din terminal, din scripturile npm și din propriul cod</td>
</tr>
</table>

## Pornire rapidă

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

## Înainte și după

Rezultatul real al comenzii de mai sus:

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

## Opțiuni

| Opțiune | Ce face |
|---|---|
| <code>--src &lt;dir&gt;</code> | dosarul cu fișierele sursă, implicit <code>src</code> |
| <code>--out &lt;dir&gt;</code> | dosarul pentru rezultat, implicit <code>build</code>; <b>este șters și creat din nou la fiecare construire</b> |
| <code>--inline-css</code> | pune stilurile locale în HTML |
| <code>--inline-js</code> | pune scripturile locale în HTML |
| <code>--inline-all</code> | ambele odată |
| <code>--generate-index</code> | creează un <code>index.html</code> simplu dacă nu există HTML |
| <code>--no-hash</code> | păstrează toate numele; necesar pentru site-uri cu service worker |
| <code>--no-hash-for &lt;list&gt;</code> | păstrează numele fișierelor a căror cale conține unul dintre cuvinte, de exemplu <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | doar comprimă JavaScript, fără codificare și redenumire |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | la fel pentru fișierele a căror cale conține unul dintre cuvinte, de exemplu <code>vendor,jquery</code> |
| <code>--version, --help</code> | versiune și ajutor |

## Din propriul cod

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Toate opțiunile sunt în <a href="API.md">descrierea API</a> (în engleză).

## Setări

Pune <code>obfuscator.json</code> lângă <code>package.json</code> dacă vrei să oprești ceva. Implicit totul este pornit:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## Cu cât se micșorează

Măsurat cu versiunea 0.0.5 pe fișiere din npm, înainte de gzip:

| Fișier | Înainte | <code>--skip-obfuscation</code> | Implicit |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Șirurile codificate ocupă mai mult loc. Un site cu mult text poate chiar să crească. Dacă dimensiunea contează mai mult decât obfuscarea, folosește <code>--skip-obfuscation</code>.

## Bine de știut

- Obfuscarea doar face codul mai greu de citit. Nu îl protejează: nu păstra niciodată parole sau chei într-un site.
- Primesc hash fișierele CSS, JS, PNG, JPG, GIF, SVG și WebP. Căile scrise ca text obișnuit, precum <code>fetch('img/a.png')</code> sau <code>new Worker('w.js')</code>, nu sunt schimbate, deci acele fișiere nu vor fi găsite. Construirea te avertizează; <code>--no-hash-for</code> păstrează aceste nume, iar un site cu service worker are nevoie de <code>--no-hash</code>. JSON, fonturile și celelalte fișiere își păstrează numele.
- TypeScript este compilat fără verificarea tipurilor; pentru asta folosește <code>tsc --noEmit</code>. <code>.tsx</code> nu este acceptat, iar importurile trebuie să se termine în <code>.js</code>.
- Fișierele cu <code>eval</code>, <code>with</code> sau decoratori sunt publicate necomprimate, cu un avertisment.

## Dezvoltare

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | testele motorului |
| `npm run test:e2e` | o aplicație construită, într-un browser real; rulează o dată <code>npx playwright install chromium</code> |
| `npm run lint` | stilul codului |
| `npm run build` | construirea paginii demonstrative din <code>src/</code> |

Mai multe despre verificări: <a href="TESTING.md">docs/TESTING.md</a>. Dacă ceva nu merge: <a href="TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a> (în engleză).

## Structură

```text
bin/              comanda
lib/              motorul: build() și pașii construirii
lib/transform/    comprimarea HTML, CSS și JavaScript
src/, tools/      pagină demonstrativă
test/             teste
docs/             documentație, traducerile acestei pagini, arhivă
.github/          verificări la fiecare push
```

## Autor și licență

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. Proiectul este distribuit sub <a href="../LICENSE">GNU GPL v3</a>.

Ai găsit o problemă? <a href="https://github.com/d9911/obf-minify-build/issues">Raporteaz-o</a>.
