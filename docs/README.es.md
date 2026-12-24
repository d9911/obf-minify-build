<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <b>Español</b> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <a href="README.pt.md">Português</a> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">Prepara un sitio estático para publicarlo: comprime HTML, CSS y JavaScript, da a cada archivo un nombre con hash y corrige todos los enlaces. Un solo comando, sin dependencias.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=es"><b>Pruébalo en el navegador</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Paquete npm</a> · <a href="API.md">API</a> · <a href="EXAMPLES.md">Ejemplos</a> · <a href="../CHANGELOG.md">Cambios</a> · <a href="https://d9911.org/">Sitio del autor</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="El comando construye un sitio pequeño, los archivos reciben nombres con hash y el código se acorta"></p>

## Qué puede hacer

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Comprime</h3>quita comentarios y espacios de HTML, CSS y JavaScript, también del código dentro de la página</td>
<td width="33%" valign="top"><h3>🔗 Hash y enlaces</h3><code>app.js</code> pasa a ser <code>app.90dc6c31.js</code>, y se corrigen los enlaces en HTML, CSS, imports y el manifiesto web</td>
<td width="33%" valign="top"><h3>♻️ Caché fiable</h3>cuando cambia un archivo, los que lo usan también reciben un nombre nuevo, y el navegador nunca mezcla versiones</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 Ofuscación ligera</h3>codifica cadenas y acorta nombres locales</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>compila archivos <code>.ts</code> si TypeScript está instalado en tu proyecto</td>
<td width="33%" valign="top"><h3>📄 Un solo archivo</h3>mete CSS y JavaScript dentro del HTML cuando lo pides</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 Prudente</h3>el código que no puede leer con seguridad queda igual, y ves un aviso</td>
<td width="33%" valign="top"><h3>📦 Sin dependencias</h3>instala un único paquete que solo necesita Node.js</td>
<td width="33%" valign="top"><h3>🧰 Comando y API</h3>funciona desde la terminal, los scripts de npm y tu propio código</td>
</tr>
</table>

## Inicio rápido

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

## Antes y después

Resultado real del comando anterior:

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

## Opciones

| Opción | Qué hace |
|---|---|
| <code>--src &lt;dir&gt;</code> | carpeta con los archivos fuente, por defecto <code>src</code> |
| <code>--out &lt;dir&gt;</code> | carpeta del resultado, por defecto <code>build</code>; <b>se borra y se crea de nuevo en cada compilación</b> |
| <code>--inline-css</code> | mete los estilos locales dentro del HTML |
| <code>--inline-js</code> | mete los scripts locales dentro del HTML |
| <code>--inline-all</code> | las dos cosas a la vez |
| <code>--generate-index</code> | crea un <code>index.html</code> sencillo si no hay HTML |
| <code>--no-hash</code> | conserva todos los nombres; necesario en sitios con service worker |
| <code>--no-hash-for &lt;list&gt;</code> | conserva los nombres de archivos cuya ruta contiene una de las palabras, por ejemplo <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | solo comprime JavaScript, sin codificar ni renombrar |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | lo mismo para archivos cuya ruta contiene una de las palabras, por ejemplo <code>vendor,jquery</code> |
| <code>--version, --help</code> | versión y ayuda |

## Desde tu propio código

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Todas las opciones están en la <a href="API.md">descripción de la API</a> (en inglés).

## Ajustes

Pon <code>obfuscator.json</code> junto a tu <code>package.json</code> si quieres desactivar algo. Por defecto todo está activado:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## Cuánto se reduce

Medido con la versión 0.0.5 en archivos de npm, antes de gzip:

| Archivo | Antes | <code>--skip-obfuscation</code> | Por defecto |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

Las cadenas codificadas ocupan más. Un sitio con mucho texto puede incluso crecer. Si el tamaño importa más que la ofuscación, usa <code>--skip-obfuscation</code>.

## Conviene saber

- La ofuscación solo hace el código más difícil de leer. No lo protege: nunca guardes contraseñas ni claves en un sitio.
- Reciben hash los archivos CSS, JS, PNG, JPG, GIF, SVG y WebP. Las rutas escritas como cadenas normales, como <code>fetch('img/a.png')</code> o <code>new Worker('w.js')</code>, no se cambian, así que esos archivos no se encontrarán. La compilación te avisa; <code>--no-hash-for</code> conserva esos nombres, y un sitio con service worker necesita <code>--no-hash</code>. JSON, fuentes y otros archivos conservan su nombre.
- TypeScript se compila sin comprobar tipos; para eso usa <code>tsc --noEmit</code>. <code>.tsx</code> no está soportado, y los imports deben terminar en <code>.js</code>.
- Los archivos con <code>eval</code>, <code>with</code> o decoradores se publican sin comprimir, con un aviso.

## Desarrollo

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | pruebas del motor |
| `npm run test:e2e` | una aplicación compilada en un navegador real; ejecuta una vez <code>npx playwright install chromium</code> |
| `npm run lint` | estilo del código |
| `npm run build` | compilación de la página de demostración desde <code>src/</code> |

Más sobre las comprobaciones: <a href="TESTING.md">docs/TESTING.md</a>. Si algo no funciona: <a href="TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a> (en inglés).

## Estructura

```text
bin/              el comando
lib/              el motor: build() y los pasos de la compilación
lib/transform/    compresión de HTML, CSS y JavaScript
src/, tools/      página de demostración
test/             pruebas
docs/             documentación, traducciones de esta página, archivo
.github/          comprobaciones en cada push
```

## Autor y licencia

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. El proyecto se distribuye bajo la <a href="../LICENSE">GNU GPL v3</a>.

¿Has encontrado un problema? <a href="https://github.com/d9911/obf-minify-build/issues">Avísanos</a>.
