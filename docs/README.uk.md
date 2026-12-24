<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <b>Українська</b> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">Готує статичний сайт до публікації: стискає HTML, CSS і JavaScript, дає кожному файлу ім’я з хешем і виправляє всі посилання. Одна команда, без залежностей.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=uk"><b>Спробувати у браузері</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Пакет npm</a> · <a href="GUIDE.md">Посібник</a> · <a href="../CHANGELOG.md">Зміни</a> · <a href="https://d9911.org/">Сайт автора</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="Команда збирає невеликий сайт, файли отримують імена з хешем, а код стає коротшим"></p>

## ✨ Що вміє

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Стискає</h3>прибирає коментарі й пробіли з HTML, CSS і JavaScript, зокрема з коду всередині сторінки</td>
<td width="33%" valign="top"><h3>🔗 Хеші й посилання</h3><code>app.js</code> стає <code>app.90dc6c31.js</code>, а посилання в HTML, CSS, імпортах і вебманіфесті виправляються</td>
<td width="33%" valign="top"><h3>♻️ Надійний кеш</h3>коли файл змінюється, файли, що його використовують, теж отримують нові імена, і браузер не змішує версії</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 Локальний перегляд</h3><code>--serve</code> показує готовий сайт за локальною адресою і збирає його знову, коли ви змінюєте файл</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>компілює файли <code>.ts</code>, якщо TypeScript встановлено у вашому проєкті</td>
<td width="33%" valign="top"><h3>🛟 Обережний</h3>код, який не вдається безпечно прочитати, лишається без змін, а ви бачите попередження</td>
</tr>
</table>

## 🚀 Швидкий старт

Потрібен Node.js 18 або новіший. Сайт лежить у теці <code>src</code>, результат потрапляє в <code>dist</code>:

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

Для щоденної роботи додайте команду в <code>package.json</code>:

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## 🎛️ Параметри

| Параметр | Що робить |
|---|---|
| <code>--src &lt;dir&gt;</code> | тека з вихідними файлами, типово <code>src</code> |
| <code>--out &lt;dir&gt;</code> | тека для результату, типово <code>build</code>; <b>її видаляють і створюють заново під час кожної збірки</b> |
| <code>--watch</code> | збирати знову після кожної зміни |
| <code>--serve</code> | показати готовий сайт у браузері й збирати знову після кожної зміни |
| <code>--port &lt;number&gt;</code> | порт для <code>--serve</code>, типово <code>8080</code> |
| <code>--inline-css</code> | вбудувати локальні стилі в HTML |
| <code>--inline-js</code> | вбудувати локальні скрипти в HTML |
| <code>--inline-all</code> | і те, і інше |
| <code>--generate-index</code> | створити простий <code>index.html</code>, якщо HTML немає |
| <code>--no-hash</code> | зберегти всі імена файлів; потрібно для сайтів із service worker |
| <code>--no-hash-for &lt;list&gt;</code> | зберегти імена файлів, у шляху яких є одне зі слів, наприклад <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | лише стиснути JavaScript, без кодування й перейменування |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | те саме для файлів, у шляху яких є одне зі слів, наприклад <code>vendor,jquery</code> |
| <code>--version, --help</code> | версія та довідка |

## 🧩 Зі свого коду

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Інші параметри, обмеження й відповіді на часті помилки є в <a href="GUIDE.md">посібнику</a> (англійською).

## 📉 Наскільки менше

Виміряно версією 0.0.5 на файлах з npm, до gzip:

| Файл | До | <code>--skip-obfuscation</code> | Типово |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Закодовані рядки займають більше місця. Сайт, де багато тексту, може навіть збільшитися. Якщо розмір важливіший за обфускацію, використовуйте <code>--skip-obfuscation</code>.

## 📌 Варто знати

- Обфускація лише ускладнює читання коду. Вона його не захищає: ніколи не зберігайте на сайті паролі чи ключі.
- Імена з хешем отримують файли CSS, JS, PNG, JPG, GIF, SVG і WebP. Шляхи, записані звичайними рядками, як-от <code>fetch('img/a.png')</code> чи <code>new Worker('w.js')</code>, не змінюються, тому такі файли не знайдуться. Збірка попередить про них; <code>--no-hash-for</code> зберігає ці імена, а сайту із service worker потрібен <code>--no-hash</code>. JSON, шрифти та інші файли зберігають свої імена.
- TypeScript компілюється без перевірки типів; для неї є <code>tsc --noEmit</code>. <code>.tsx</code> не підтримується, а імпорти мають закінчуватися на <code>.js</code>.
- Файли з <code>eval</code>, <code>with</code> або декораторами публікуються без стиснення, з попередженням.

## 🛠️ Розробка

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | приклад з <code>examples/task-list</code> за локальною адресою |
| `npm test` | тести рушія |
| `npm run test:e2e` | зібраний застосунок у справжньому браузері; один раз виконайте <code>npx playwright install chromium</code> |
| `npm run lint` | стиль коду |

## 🧪 Технології та ліцензії

| Інструмент | Що робить тут | Ліцензія |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | компілює файли <code>.ts</code> і перевіряє типи; встановлюється лише за потреби | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | відкриває зібраний приклад у справжньому браузері | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | перевіряє JavaScript проєкту | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | перевіряє CSS | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | перевіряє HTML | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | збирає сторінку проєкту знову під час редагування | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | текст сторінки проєкту | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | код на сторінці проєкту | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

Пакет npm містить лише власний код. Інструменти потрібні тільки для розробки, а шрифти використано тільки на сторінці проєкту; тексти їхніх ліцензій лежать у <a href="../src/fonts">src/fonts</a>.

## ⚖️ Автор і ліцензія

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. Проєкт поширюється за ліцензією <a href="../LICENSE">GNU GPL v3</a>.

<a href="../LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
