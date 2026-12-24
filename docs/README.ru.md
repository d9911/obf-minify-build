<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <b>Русский</b></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">Готовит статический сайт к публикации: сжимает HTML, CSS и JavaScript, даёт каждому файлу имя с хешем и исправляет все ссылки. Одна команда, без зависимостей.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=ru"><b>Попробовать в браузере</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Пакет npm</a> · <a href="GUIDE.md">Руководство</a> · <a href="../CHANGELOG.md">Изменения</a> · <a href="https://d9911.org/">Сайт автора</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="Команда собирает небольшой сайт, файлы получают имена с хешем, а код становится короче"></p>

## ✨ Что умеет

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Сжимает</h3>убирает комментарии и пробелы из HTML, CSS и JavaScript, в том числе из кода внутри страницы</td>
<td width="33%" valign="top"><h3>🔗 Хеши и ссылки</h3><code>app.js</code> становится <code>app.90dc6c31.js</code>, а ссылки в HTML, CSS, импортах и веб-манифесте исправляются</td>
<td width="33%" valign="top"><h3>♻️ Надёжный кеш</h3>когда файл меняется, файлы, которые его используют, тоже получают новые имена, и браузер не смешивает версии</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 Просмотр у себя</h3><code>--serve</code> показывает готовый сайт по локальному адресу и собирает его заново, когда вы меняете файл</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>компилирует файлы <code>.ts</code>, если TypeScript установлен в вашем проекте</td>
<td width="33%" valign="top"><h3>🛟 Осторожный</h3>код, который не удаётся безопасно прочитать, остаётся как был, а вы видите предупреждение</td>
</tr>
</table>

## 🚀 Быстрый старт

Нужен Node.js 18 или новее. Сайт лежит в папке <code>src</code>, результат попадает в <code>dist</code>:

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

Для ежедневной работы добавьте команду в <code>package.json</code>:

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## 🎛️ Параметры

| Параметр | Что делает |
|---|---|
| <code>--src &lt;dir&gt;</code> | папка с исходными файлами, по умолчанию <code>src</code> |
| <code>--out &lt;dir&gt;</code> | папка для результата, по умолчанию <code>build</code>; <b>она удаляется и создаётся заново при каждой сборке</b> |
| <code>--watch</code> | собирать заново после каждого изменения |
| <code>--serve</code> | показать готовый сайт в браузере и собирать заново после каждого изменения |
| <code>--port &lt;number&gt;</code> | порт для <code>--serve</code>, по умолчанию <code>8080</code> |
| <code>--inline-css</code> | встроить локальные стили в HTML |
| <code>--inline-js</code> | встроить локальные скрипты в HTML |
| <code>--inline-all</code> | и то, и другое |
| <code>--generate-index</code> | создать простой <code>index.html</code>, если HTML нет |
| <code>--no-hash</code> | сохранить все имена файлов; нужно для сайтов с service worker |
| <code>--no-hash-for &lt;list&gt;</code> | сохранить имена файлов, в пути которых есть одно из слов, например <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | только сжать JavaScript, без кодирования и переименования |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | то же для файлов, в пути которых есть одно из слов, например <code>vendor,jquery</code> |
| <code>--version, --help</code> | версия и справка |

## 🧩 Из своего кода

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Другие параметры, ограничения и ответы на частые ошибки есть в <a href="GUIDE.md">руководстве</a> (на английском).

## 📉 Насколько меньше

Измерено версией 0.0.5 на файлах из npm, до gzip:

| Файл | До | <code>--skip-obfuscation</code> | По умолчанию |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Закодированные строки занимают больше места. Сайт, где много текста, может даже вырасти. Если размер важнее обфускации, используйте <code>--skip-obfuscation</code>.

## 📌 Полезно знать

- Обфускация только мешает читать код. Она его не защищает: никогда не храните на сайте пароли и ключи.
- Имена с хешем получают файлы CSS, JS, PNG, JPG, GIF, SVG и WebP. Пути, записанные обычными строками, например <code>fetch('img/a.png')</code> или <code>new Worker('w.js')</code>, не меняются, поэтому такие файлы не найдутся. Сборка предупредит о них; <code>--no-hash-for</code> сохраняет эти имена, а сайту с service worker нужен <code>--no-hash</code>. JSON, шрифты и другие файлы сохраняют свои имена.
- TypeScript компилируется без проверки типов; для неё есть <code>tsc --noEmit</code>. <code>.tsx</code> не поддерживается, а импорты должны заканчиваться на <code>.js</code>.
- Файлы с <code>eval</code>, <code>with</code> или декораторами публикуются без сжатия, с предупреждением.

## 🛠️ Разработка

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | пример из <code>examples/task-list</code> по локальному адресу |
| `npm test` | тесты движка |
| `npm run test:e2e` | собранное приложение в настоящем браузере; один раз выполните <code>npx playwright install chromium</code> |
| `npm run lint` | стиль кода |

## 🧪 Технологии и лицензии

| Инструмент | Что делает здесь | Лицензия |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | компилирует файлы <code>.ts</code> и проверяет типы; ставится, только если нужен | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | открывает собранный пример в настоящем браузере | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | проверяет JavaScript проекта | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | проверяет CSS | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | проверяет HTML | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | собирает страницу проекта заново во время правок | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | текст страницы проекта | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | код на странице проекта | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

В пакете npm лежит только собственный код. Инструменты нужны только для разработки, а шрифты используются только на странице проекта; тексты их лицензий лежат в <a href="../src/fonts">src/fonts</a>.

## ⚖️ Автор и лицензия

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. Проект распространяется по лицензии <a href="../LICENSE">GNU GPL v3</a>.

<a href="../LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
