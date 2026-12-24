<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <b>Українська</b> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">Готує статичний сайт до публікації: стискає HTML, CSS і JavaScript, дає кожному файлу ім’я з хешем і виправляє всі посилання. Одна команда, без залежностей.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=uk"><b>Спробувати у браузері</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Пакет npm</a> · <a href="API.md">API</a> · <a href="EXAMPLES.md">Приклади</a> · <a href="../CHANGELOG.md">Зміни</a> · <a href="https://d9911.org/">Сайт автора</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="Команда збирає невеликий сайт, файли отримують імена з хешем, а код стає коротшим"></p>

## Що вміє

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Стискає</h3>прибирає коментарі й пробіли з HTML, CSS і JavaScript, зокрема з коду всередині сторінки</td>
<td width="33%" valign="top"><h3>🔗 Хеші й посилання</h3><code>app.js</code> стає <code>app.90dc6c31.js</code>, а посилання в HTML, CSS, імпортах і вебманіфесті виправляються</td>
<td width="33%" valign="top"><h3>♻️ Надійний кеш</h3>коли файл змінюється, файли, що його використовують, теж отримують нові імена, і браузер не змішує версії</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 Легка обфускація</h3>кодує рядки й скорочує локальні імена</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>компілює файли <code>.ts</code>, якщо TypeScript встановлено у вашому проєкті</td>
<td width="33%" valign="top"><h3>📄 Один файл</h3>на ваш запит вбудовує CSS і JavaScript у HTML</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 Обережний</h3>код, який не вдається безпечно прочитати, лишається без змін, а ви бачите попередження</td>
<td width="33%" valign="top"><h3>📦 Без залежностей</h3>встановлює один пакет, якому потрібен лише Node.js</td>
<td width="33%" valign="top"><h3>🧰 Команда й API</h3>працює з термінала, скриптів npm і вашого коду</td>
</tr>
</table>

## Швидкий старт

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

## До і після

Справжній результат команди вище:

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

## Параметри

| Параметр | Що робить |
|---|---|
| <code>--src &lt;dir&gt;</code> | тека з вихідними файлами, типово <code>src</code> |
| <code>--out &lt;dir&gt;</code> | тека для результату, типово <code>build</code>; <b>її видаляють і створюють заново під час кожної збірки</b> |
| <code>--inline-css</code> | вбудувати локальні стилі в HTML |
| <code>--inline-js</code> | вбудувати локальні скрипти в HTML |
| <code>--inline-all</code> | і те, і інше |
| <code>--generate-index</code> | створити простий <code>index.html</code>, якщо HTML немає |
| <code>--no-hash</code> | зберегти всі імена файлів; потрібно для сайтів із service worker |
| <code>--no-hash-for &lt;list&gt;</code> | зберегти імена файлів, у шляху яких є одне зі слів, наприклад <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | лише стиснути JavaScript, без кодування й перейменування |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | те саме для файлів, у шляху яких є одне зі слів, наприклад <code>vendor,jquery</code> |
| <code>--version, --help</code> | версія та довідка |

## Зі свого коду

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Усі параметри є в <a href="API.md">описі API</a> (англійською).

## Налаштування

Покладіть <code>obfuscator.json</code> поруч із <code>package.json</code>, якщо хочете щось вимкнути. Типово все ввімкнено:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## Наскільки менше

Виміряно версією 0.0.5 на файлах з npm, до gzip:

| Файл | До | <code>--skip-obfuscation</code> | Типово |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Закодовані рядки займають більше місця. Сайт, де багато тексту, може навіть збільшитися. Якщо розмір важливіший за обфускацію, використовуйте <code>--skip-obfuscation</code>.

## Варто знати

- Обфускація лише ускладнює читання коду. Вона його не захищає: ніколи не зберігайте на сайті паролі чи ключі.
- Імена з хешем отримують файли CSS, JS, PNG, JPG, GIF, SVG і WebP. Шляхи, записані звичайними рядками, як-от <code>fetch('img/a.png')</code> чи <code>new Worker('w.js')</code>, не змінюються, тому такі файли не знайдуться. Збірка попередить про них; <code>--no-hash-for</code> зберігає ці імена, а сайту із service worker потрібен <code>--no-hash</code>. JSON, шрифти та інші файли зберігають свої імена.
- TypeScript компілюється без перевірки типів; для неї є <code>tsc --noEmit</code>. <code>.tsx</code> не підтримується, а імпорти мають закінчуватися на <code>.js</code>.
- Файли з <code>eval</code>, <code>with</code> або декораторами публікуються без стиснення, з попередженням.

## Розробка

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | тести рушія |
| `npm run test:e2e` | зібраний застосунок у справжньому браузері; один раз виконайте <code>npx playwright install chromium</code> |
| `npm run lint` | стиль коду |
| `npm run build` | збірка демосторінки з <code>src/</code> |

Докладніше про перевірки: <a href="TESTING.md">docs/TESTING.md</a>. Якщо щось не працює: <a href="TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a> (англійською).

## Структура

```text
bin/              команда
lib/              рушій: build() і кроки збірки
lib/transform/    стиснення HTML, CSS і JavaScript
src/, tools/      демосторінка
test/             тести
docs/             документація, переклади цієї сторінки, архів
.github/          перевірки під час кожного push
```

## Автор і ліцензія

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. Проєкт поширюється за ліцензією <a href="../LICENSE">GNU GPL v3</a>.

Знайшли проблему? <a href="https://github.com/d9911/obf-minify-build/issues">Повідомте про неї</a>.
