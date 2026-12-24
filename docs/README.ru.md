<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <b>Русский</b></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">Готовит статический сайт к публикации: сжимает HTML, CSS и JavaScript, даёт каждому файлу имя с хешем и исправляет все ссылки. Одна команда, без зависимостей.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=ru"><b>Попробовать в браузере</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Пакет npm</a> · <a href="API.md">API</a> · <a href="EXAMPLES.md">Примеры</a> · <a href="../CHANGELOG.md">Изменения</a> · <a href="https://d9911.org/">Сайт автора</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="Команда собирает небольшой сайт, файлы получают имена с хешем, а код становится короче"></p>

## Что умеет

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Сжимает</h3>убирает комментарии и пробелы из HTML, CSS и JavaScript, в том числе из кода внутри страницы</td>
<td width="33%" valign="top"><h3>🔗 Хеши и ссылки</h3><code>app.js</code> становится <code>app.90dc6c31.js</code>, а ссылки в HTML, CSS, импортах и веб-манифесте исправляются</td>
<td width="33%" valign="top"><h3>♻️ Надёжный кеш</h3>когда файл меняется, файлы, которые его используют, тоже получают новые имена, и браузер не смешивает версии</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 Лёгкая обфускация</h3>кодирует строки и сокращает локальные имена</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>компилирует файлы <code>.ts</code>, если TypeScript установлен в вашем проекте</td>
<td width="33%" valign="top"><h3>📄 Один файл</h3>по вашей просьбе встраивает CSS и JavaScript в HTML</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 Осторожный</h3>код, который не удаётся безопасно прочитать, остаётся как был, а вы видите предупреждение</td>
<td width="33%" valign="top"><h3>📦 Без зависимостей</h3>ставит один пакет, которому нужен только Node.js</td>
<td width="33%" valign="top"><h3>🧰 Команда и API</h3>работает из терминала, скриптов npm и вашего кода</td>
</tr>
</table>

## Быстрый старт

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

## До и после

Настоящий результат команды выше:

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

## Параметры

| Параметр | Что делает |
|---|---|
| <code>--src &lt;dir&gt;</code> | папка с исходными файлами, по умолчанию <code>src</code> |
| <code>--out &lt;dir&gt;</code> | папка для результата, по умолчанию <code>build</code>; <b>она удаляется и создаётся заново при каждой сборке</b> |
| <code>--inline-css</code> | встроить локальные стили в HTML |
| <code>--inline-js</code> | встроить локальные скрипты в HTML |
| <code>--inline-all</code> | и то, и другое |
| <code>--generate-index</code> | создать простой <code>index.html</code>, если HTML нет |
| <code>--no-hash</code> | сохранить все имена файлов; нужно для сайтов с service worker |
| <code>--no-hash-for &lt;list&gt;</code> | сохранить имена файлов, в пути которых есть одно из слов, например <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | только сжать JavaScript, без кодирования и переименования |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | то же для файлов, в пути которых есть одно из слов, например <code>vendor,jquery</code> |
| <code>--version, --help</code> | версия и справка |

## Из своего кода

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Все параметры есть в <a href="API.md">описании API</a> (на английском).

## Настройки

Положите <code>obfuscator.json</code> рядом с <code>package.json</code>, если хотите что-то выключить. По умолчанию всё включено:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## Насколько меньше

Измерено версией 0.0.5 на файлах из npm, до gzip:

| Файл | До | <code>--skip-obfuscation</code> | По умолчанию |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Закодированные строки занимают больше места. Сайт, где много текста, может даже вырасти. Если размер важнее обфускации, используйте <code>--skip-obfuscation</code>.

## Полезно знать

- Обфускация только мешает читать код. Она его не защищает: никогда не храните на сайте пароли и ключи.
- Имена с хешем получают файлы CSS, JS, PNG, JPG, GIF, SVG и WebP. Пути, записанные обычными строками, например <code>fetch('img/a.png')</code> или <code>new Worker('w.js')</code>, не меняются, поэтому такие файлы не найдутся. Сборка предупредит о них; <code>--no-hash-for</code> сохраняет эти имена, а сайту с service worker нужен <code>--no-hash</code>. JSON, шрифты и другие файлы сохраняют свои имена.
- TypeScript компилируется без проверки типов; для неё есть <code>tsc --noEmit</code>. <code>.tsx</code> не поддерживается, а импорты должны заканчиваться на <code>.js</code>.
- Файлы с <code>eval</code>, <code>with</code> или декораторами публикуются без сжатия, с предупреждением.

## Разработка

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | тесты движка |
| `npm run test:e2e` | собранное приложение в настоящем браузере; один раз выполните <code>npx playwright install chromium</code> |
| `npm run lint` | стиль кода |
| `npm run build` | сборка демостраницы из <code>src/</code> |

Подробнее о проверках: <a href="TESTING.md">docs/TESTING.md</a>. Если что-то не работает: <a href="TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a> (на английском).

## Структура

```text
bin/              команда
lib/              движок: build() и шаги сборки
lib/transform/    сжатие HTML, CSS и JavaScript
src/, tools/      демостраница
test/             тесты
docs/             документация, переводы этой страницы, архив
.github/          проверки при каждом push
```

## Автор и лицензия

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. Проект распространяется по лицензии <a href="../LICENSE">GNU GPL v3</a>.

Нашли проблему? <a href="https://github.com/d9911/obf-minify-build/issues">Сообщите о ней</a>.
