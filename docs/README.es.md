<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <b>Español</b> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">Prepara un sitio estático para publicarlo: comprime HTML, CSS y JavaScript, da a cada archivo un nombre con hash y corrige todos los enlaces. Un solo comando, sin dependencias.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=es"><b>Pruébalo en el navegador</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Paquete npm</a> · <a href="GUIDE.md">Guía</a> · <a href="../CHANGELOG.md">Cambios</a> · <a href="https://d9911.org/">Sitio del autor</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="El comando construye un sitio pequeño, los archivos reciben nombres con hash y el código se acorta"></p>

## ✨ Qué puede hacer

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Comprime</h3>quita comentarios y espacios de HTML, CSS y JavaScript, también del código dentro de la página</td>
<td width="33%" valign="top"><h3>🔗 Hash y enlaces</h3><code>app.js</code> pasa a ser <code>app.90dc6c31.js</code>, y se corrigen los enlaces en HTML, CSS, imports y el manifiesto web</td>
<td width="33%" valign="top"><h3>♻️ Caché fiable</h3>cuando cambia un archivo, los que lo usan también reciben un nombre nuevo, y el navegador nunca mezcla versiones</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 Vista local</h3><code>--serve</code> muestra el sitio terminado en una dirección local y lo vuelve a compilar cuando cambias un archivo</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>compila archivos <code>.ts</code> si TypeScript está instalado en tu proyecto</td>
<td width="33%" valign="top"><h3>🛟 Prudente</h3>el código que no puede leer con seguridad queda igual, y ves un aviso</td>
</tr>
</table>

## 🚀 Inicio rápido

Necesitas Node.js 18 o posterior. El sitio está en la carpeta <code>src</code> y el resultado va a <code>dist</code>:

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

Para el uso diario, añade el comando a <code>package.json</code>:

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## 🎛️ Opciones

| Opción | Qué hace |
|---|---|
| <code>--src &lt;dir&gt;</code> | carpeta con los archivos fuente, por defecto <code>src</code> |
| <code>--out &lt;dir&gt;</code> | carpeta del resultado, por defecto <code>build</code>; <b>se borra y se crea de nuevo en cada compilación</b> |
| <code>--watch</code> | vuelve a compilar después de cada cambio |
| <code>--serve</code> | muestra el sitio terminado en el navegador y vuelve a compilar después de cada cambio |
| <code>--port &lt;number&gt;</code> | puerto para <code>--serve</code>, por defecto <code>8080</code> |
| <code>--inline-css</code> | mete los estilos locales dentro del HTML |
| <code>--inline-js</code> | mete los scripts locales dentro del HTML |
| <code>--inline-all</code> | las dos cosas a la vez |
| <code>--generate-index</code> | crea un <code>index.html</code> sencillo si no hay HTML |
| <code>--no-hash</code> | conserva todos los nombres; necesario en sitios con service worker |
| <code>--no-hash-for &lt;list&gt;</code> | conserva los nombres de archivos cuya ruta contiene una de las palabras, por ejemplo <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | solo comprime JavaScript, sin codificar ni renombrar |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | lo mismo para archivos cuya ruta contiene una de las palabras, por ejemplo <code>vendor,jquery</code> |
| <code>--version, --help</code> | versión y ayuda |

## 🧩 Desde tu propio código

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Más opciones, límites y respuestas a errores frecuentes: <a href="GUIDE.md">guía</a> (en inglés).

## 📉 Cuánto se reduce

Medido con la versión 0.0.5 en archivos de npm, antes de gzip:

| Archivo | Antes | <code>--skip-obfuscation</code> | Por defecto |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Las cadenas codificadas ocupan más. Un sitio con mucho texto puede incluso crecer. Si el tamaño importa más que la ofuscación, usa <code>--skip-obfuscation</code>.

## 📌 Conviene saber

- La ofuscación solo hace el código más difícil de leer. No lo protege: nunca guardes contraseñas ni claves en un sitio.
- Reciben hash los archivos CSS, JS, PNG, JPG, GIF, SVG y WebP. Las rutas escritas como cadenas normales, como <code>fetch('img/a.png')</code> o <code>new Worker('w.js')</code>, no se cambian, así que esos archivos no se encontrarán. La compilación te avisa; <code>--no-hash-for</code> conserva esos nombres, y un sitio con service worker necesita <code>--no-hash</code>. JSON, fuentes y otros archivos conservan su nombre.
- TypeScript se compila sin comprobar tipos; para eso usa <code>tsc --noEmit</code>. <code>.tsx</code> no está soportado, y los imports deben terminar en <code>.js</code>.
- Los archivos con <code>eval</code>, <code>with</code> o decoradores se publican sin comprimir, con un aviso.

## 🛠️ Desarrollo

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | el ejemplo de <code>examples/task-list</code> en una dirección local |
| `npm test` | pruebas del motor |
| `npm run test:e2e` | una aplicación compilada en un navegador real; ejecuta una vez <code>npx playwright install chromium</code> |
| `npm run lint` | estilo del código |

## 🧪 Tecnologías y licencias

| Herramienta | Para qué sirve aquí | Licencia |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | compila archivos <code>.ts</code> y comprueba los tipos; se instala solo si lo necesitas | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | abre el ejemplo compilado en un navegador real | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | revisa el JavaScript del proyecto | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | revisa el CSS | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | revisa el HTML | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | vuelve a compilar la página del proyecto mientras se edita | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | texto de la página del proyecto | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | código en la página del proyecto | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

El paquete npm contiene solo su propio código. Las herramientas se necesitan solo para el desarrollo, y las fuentes se usan solo en la página del proyecto; sus licencias están en <a href="../src/fonts">src/fonts</a>.

## ⚖️ Autor y licencia

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. El proyecto se distribuye bajo la <a href="../LICENSE">GNU GPL v3</a>.

<a href="../LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
