<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <b>Deutsch</b> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">Bereitet eine statische Website für die Veröffentlichung vor: komprimiert HTML, CSS und JavaScript, gibt jeder Datei einen Namen mit Hash und passt alle Verweise an. Ein Befehl, keine Abhängigkeiten.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=de"><b>Im Browser ausprobieren</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">npm-Paket</a> · <a href="API.md">API</a> · <a href="EXAMPLES.md">Beispiele</a> · <a href="../CHANGELOG.md">Änderungen</a> · <a href="https://d9911.org/">Website des Autors</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="Der Befehl baut eine kleine Website, die Dateien bekommen Namen mit Hash, und der Code wird kürzer"></p>

## Was es kann

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Komprimieren</h3>entfernt Kommentare und Leerzeichen aus HTML, CSS und JavaScript, auch aus Code in der Seite</td>
<td width="33%" valign="top"><h3>🔗 Hashes und Verweise</h3>aus <code>app.js</code> wird <code>app.90dc6c31.js</code>, und Verweise in HTML, CSS, Imports und im Web-Manifest werden angepasst</td>
<td width="33%" valign="top"><h3>♻️ Verlässlicher Cache</h3>ändert sich eine Datei, bekommen auch die Dateien, die sie verwenden, neue Namen; der Browser mischt nie Versionen</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 Leichte Verschleierung</h3>kodiert Zeichenketten und kürzt lokale Namen</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>übersetzt <code>.ts</code>-Dateien, wenn TypeScript in deinem Projekt installiert ist</td>
<td width="33%" valign="top"><h3>📄 Eine Datei</h3>setzt CSS und JavaScript auf Wunsch direkt ins HTML</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 Vorsichtig</h3>Code, der sich nicht sicher lesen lässt, bleibt unverändert, und du siehst eine Warnung</td>
<td width="33%" valign="top"><h3>📦 Keine Abhängigkeiten</h3>installiert ein einziges Paket, das nur Node.js braucht</td>
<td width="33%" valign="top"><h3>🧰 Befehl und API</h3>läuft im Terminal, in npm-Skripten und in eigenem Code</td>
</tr>
</table>

## Schnellstart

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

## Vorher und nachher

Das echte Ergebnis des Befehls oben:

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

## Optionen

| Option | Was sie tut |
|---|---|
| <code>--src &lt;dir&gt;</code> | Ordner mit den Quelldateien, Standard: <code>src</code> |
| <code>--out &lt;dir&gt;</code> | Ordner für das Ergebnis, Standard: <code>build</code>; <b>er wird bei jedem Build gelöscht und neu angelegt</b> |
| <code>--inline-css</code> | lokale Styles ins HTML setzen |
| <code>--inline-js</code> | lokale Skripte ins HTML setzen |
| <code>--inline-all</code> | beides zusammen |
| <code>--generate-index</code> | eine einfache <code>index.html</code> anlegen, wenn es kein HTML gibt |
| <code>--no-hash</code> | alle Dateinamen behalten; nötig für Websites mit Service Worker |
| <code>--no-hash-for &lt;list&gt;</code> | Namen der Dateien behalten, deren Pfad eines der Wörter enthält, zum Beispiel <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | JavaScript nur komprimieren, ohne Kodieren und Umbenennen |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | dasselbe für Dateien, deren Pfad eines der Wörter enthält, zum Beispiel <code>vendor,jquery</code> |
| <code>--version, --help</code> | Version und Hilfe |

## Aus eigenem Code

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Alle Optionen stehen in der <a href="API.md">API-Beschreibung</a> (Englisch).

## Einstellungen

Lege <code>obfuscator.json</code> neben deine <code>package.json</code>, wenn du etwas abschalten willst. Standardmäßig ist alles an:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## Wie viel kleiner

Gemessen mit Version 0.0.5 an Dateien aus npm, vor gzip:

| Datei | Vorher | <code>--skip-obfuscation</code> | Standard |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Kodierte Zeichenketten brauchen mehr Platz. Eine Website mit viel Text kann sogar größer werden. Wenn dir die Größe wichtiger ist als die Verschleierung, nimm <code>--skip-obfuscation</code>.

## Gut zu wissen

- Verschleierung macht Code nur schwerer lesbar. Sie schützt ihn nicht: Passwörter und Schlüssel gehören nie in eine Website.
- Namen mit Hash bekommen CSS-, JS-, PNG-, JPG-, GIF-, SVG- und WebP-Dateien. Pfade in gewöhnlichen Zeichenketten wie <code>fetch('img/a.png')</code> oder <code>new Worker('w.js')</code> bleiben unverändert, solche Dateien werden also nicht gefunden. Der Build warnt davor; <code>--no-hash-for</code> behält diese Namen, und eine Website mit Service Worker braucht <code>--no-hash</code>. JSON, Schriften und andere Dateien behalten ihren Namen.
- TypeScript wird ohne Typprüfung übersetzt; dafür gibt es <code>tsc --noEmit</code>. <code>.tsx</code> wird nicht unterstützt, und Imports müssen auf <code>.js</code> enden.
- Dateien mit <code>eval</code>, <code>with</code> oder Dekoratoren werden unkomprimiert und mit einer Warnung übernommen.

## Entwicklung

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | Tests der Engine |
| `npm run test:e2e` | eine gebaute Anwendung in einem echten Browser; einmalig <code>npx playwright install chromium</code> ausführen |
| `npm run lint` | Codestil |
| `npm run build` | Build der Demoseite aus <code>src/</code> |

Mehr zu den Prüfungen: <a href="TESTING.md">docs/TESTING.md</a>. Wenn etwas nicht funktioniert: <a href="TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a> (Englisch).

## Aufbau

```text
bin/              der Befehl
lib/              die Engine: build() und die Schritte eines Builds
lib/transform/    Komprimierung von HTML, CSS und JavaScript
src/, tools/      Demoseite
test/             Tests
docs/             Dokumentation, Übersetzungen dieser Seite, Archiv
.github/          Prüfungen bei jedem Push
```

## Autor und Lizenz

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. Das Projekt steht unter der <a href="../LICENSE">GNU GPL v3</a>.

Ein Problem gefunden? <a href="https://github.com/d9911/obf-minify-build/issues">Melde es</a>.
