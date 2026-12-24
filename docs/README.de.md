<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <b>Deutsch</b> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">Bereitet eine statische Website für die Veröffentlichung vor: komprimiert HTML, CSS und JavaScript, gibt jeder Datei einen Namen mit Hash und passt alle Verweise an. Ein Befehl, keine Abhängigkeiten.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=de"><b>Im Browser ausprobieren</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">npm-Paket</a> · <a href="GUIDE.md">Anleitung</a> · <a href="../CHANGELOG.md">Änderungen</a> · <a href="https://d9911.org/">Website des Autors</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="Der Befehl baut eine kleine Website, die Dateien bekommen Namen mit Hash, und der Code wird kürzer"></p>

## ✨ Was es kann

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Komprimieren</h3>entfernt Kommentare und Leerzeichen aus HTML, CSS und JavaScript, auch aus Code in der Seite</td>
<td width="33%" valign="top"><h3>🔗 Hashes und Verweise</h3>aus <code>app.js</code> wird <code>app.90dc6c31.js</code>, und Verweise in HTML, CSS, Imports und im Web-Manifest werden angepasst</td>
<td width="33%" valign="top"><h3>♻️ Verlässlicher Cache</h3>ändert sich eine Datei, bekommen auch die Dateien, die sie verwenden, neue Namen; der Browser mischt nie Versionen</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 Lokale Vorschau</h3><code>--serve</code> zeigt die fertige Website unter einer lokalen Adresse und baut sie neu, wenn du eine Datei änderst</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>übersetzt <code>.ts</code>-Dateien, wenn TypeScript in deinem Projekt installiert ist</td>
<td width="33%" valign="top"><h3>🛟 Vorsichtig</h3>Code, der sich nicht sicher lesen lässt, bleibt unverändert, und du siehst eine Warnung</td>
</tr>
</table>

## 🚀 Schnellstart

Du brauchst Node.js 18 oder neuer. Die Website liegt im Ordner <code>src</code>, das Ergebnis kommt nach <code>dist</code>:

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

Für jeden Tag trägst du den Befehl in <code>package.json</code> ein:

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## 🎛️ Optionen

| Option | Was sie tut |
|---|---|
| <code>--src &lt;dir&gt;</code> | Ordner mit den Quelldateien, Standard: <code>src</code> |
| <code>--out &lt;dir&gt;</code> | Ordner für das Ergebnis, Standard: <code>build</code>; <b>er wird bei jedem Build gelöscht und neu angelegt</b> |
| <code>--watch</code> | nach jeder Änderung neu bauen |
| <code>--serve</code> | die fertige Website im Browser zeigen und nach jeder Änderung neu bauen |
| <code>--port &lt;number&gt;</code> | Port für <code>--serve</code>, Standard: <code>8080</code> |
| <code>--inline-css</code> | lokale Styles ins HTML setzen |
| <code>--inline-js</code> | lokale Skripte ins HTML setzen |
| <code>--inline-all</code> | beides zusammen |
| <code>--generate-index</code> | eine einfache <code>index.html</code> anlegen, wenn es kein HTML gibt |
| <code>--no-hash</code> | alle Dateinamen behalten; nötig für Websites mit Service Worker |
| <code>--no-hash-for &lt;list&gt;</code> | Namen der Dateien behalten, deren Pfad eines der Wörter enthält, zum Beispiel <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | JavaScript nur komprimieren, ohne Kodieren und Umbenennen |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | dasselbe für Dateien, deren Pfad eines der Wörter enthält, zum Beispiel <code>vendor,jquery</code> |
| <code>--version, --help</code> | Version und Hilfe |

## 🧩 Aus eigenem Code

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Weitere Optionen, Grenzen und Antworten auf häufige Fehler stehen in der <a href="GUIDE.md">Anleitung</a> (Englisch).

## 📉 Wie viel kleiner

Gemessen mit Version 0.0.5 an Dateien aus npm, vor gzip:

| Datei | Vorher | <code>--skip-obfuscation</code> | Standard |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Kodierte Zeichenketten brauchen mehr Platz. Eine Website mit viel Text kann sogar größer werden. Wenn dir die Größe wichtiger ist als die Verschleierung, nimm <code>--skip-obfuscation</code>.

## 📌 Gut zu wissen

- Verschleierung macht Code nur schwerer lesbar. Sie schützt ihn nicht: Passwörter und Schlüssel gehören nie in eine Website.
- Namen mit Hash bekommen CSS-, JS-, PNG-, JPG-, GIF-, SVG- und WebP-Dateien. Pfade in gewöhnlichen Zeichenketten wie <code>fetch('img/a.png')</code> oder <code>new Worker('w.js')</code> bleiben unverändert, solche Dateien werden also nicht gefunden. Der Build warnt davor; <code>--no-hash-for</code> behält diese Namen, und eine Website mit Service Worker braucht <code>--no-hash</code>. JSON, Schriften und andere Dateien behalten ihren Namen.
- TypeScript wird ohne Typprüfung übersetzt; dafür gibt es <code>tsc --noEmit</code>. <code>.tsx</code> wird nicht unterstützt, und Imports müssen auf <code>.js</code> enden.
- Dateien mit <code>eval</code>, <code>with</code> oder Dekoratoren werden unkomprimiert und mit einer Warnung übernommen.

## 🛠️ Entwicklung

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | das Beispiel aus <code>examples/task-list</code> unter einer lokalen Adresse |
| `npm test` | Tests der Engine |
| `npm run test:e2e` | eine gebaute Anwendung in einem echten Browser; einmalig <code>npx playwright install chromium</code> ausführen |
| `npm run lint` | Codestil |

## 🧪 Technik und Lizenzen

| Werkzeug | Aufgabe hier | Lizenz |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | übersetzt <code>.ts</code>-Dateien und prüft die Typen; nur bei Bedarf installiert | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | öffnet das gebaute Beispiel in einem echten Browser | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | prüft das JavaScript des Projekts | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | prüft das CSS | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | prüft das HTML | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | baut die Projektseite beim Bearbeiten neu | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | Text der Projektseite | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | Code auf der Projektseite | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

Das npm-Paket enthält nur eigenen Code. Die Werkzeuge werden nur für die Entwicklung gebraucht, die Schriften nur auf der Projektseite; ihre Lizenztexte liegen in <a href="../src/fonts">src/fonts</a>.

## ⚖️ Autor und Lizenz

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. Das Projekt steht unter der <a href="../LICENSE">GNU GPL v3</a>.

<a href="../LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
