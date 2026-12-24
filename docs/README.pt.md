<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <b>Português</b> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge"></p>

<p align="center">Prepara um site estático para publicação: comprime HTML, CSS e JavaScript, dá a cada ficheiro um nome com hash e corrige todas as ligações. Um comando, sem dependências.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=pt"><b>Experimente no navegador</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Pacote npm</a> · <a href="API.md">API</a> · <a href="EXAMPLES.md">Exemplos</a> · <a href="../CHANGELOG.md">Alterações</a> · <a href="https://d9911.org/">Site do autor</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?color=ce93d8"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-90caf9"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="O comando constrói um pequeno site, os ficheiros recebem nomes com hash e o código fica mais curto"></p>

## O que faz

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Comprime</h3>remove comentários e espaços de HTML, CSS e JavaScript, incluindo o código dentro da página</td>
<td width="33%" valign="top"><h3>🔗 Hash e ligações</h3><code>app.js</code> passa a <code>app.90dc6c31.js</code>, e as ligações em HTML, CSS, imports e no manifesto web são corrigidas</td>
<td width="33%" valign="top"><h3>♻️ Cache fiável</h3>quando um ficheiro muda, os que o usam também recebem um nome novo, e o navegador nunca mistura versões</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🙈 Ofuscação leve</h3>codifica cadeias de texto e encurta nomes locais</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>compila ficheiros <code>.ts</code> se o TypeScript estiver instalado no seu projeto</td>
<td width="33%" valign="top"><h3>📄 Um só ficheiro</h3>coloca CSS e JavaScript dentro do HTML quando pedido</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🛟 Cauteloso</h3>o código que não consegue ler com segurança fica igual, e aparece um aviso</td>
<td width="33%" valign="top"><h3>📦 Sem dependências</h3>instala um único pacote que só precisa do Node.js</td>
<td width="33%" valign="top"><h3>🧰 Comando e API</h3>funciona no terminal, nos scripts do npm e no seu próprio código</td>
</tr>
</table>

## Início rápido

Precisa do Node.js 18 ou mais recente. O site está na pasta <code>src</code> e o resultado vai para <code>dist</code>:

```bash
npm install --save-dev obf-minify-build
npx obf-minify-build --src src --out dist
```

Para o dia a dia, adicione o comando ao <code>package.json</code>:

```json
{
  "scripts": {
    "build": "obf-minify-build --src src --out dist"
  }
}
```

## Antes e depois

Resultado real do comando acima:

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

## Opções

| Opção | O que faz |
|---|---|
| <code>--src &lt;dir&gt;</code> | pasta com os ficheiros de origem, por omissão <code>src</code> |
| <code>--out &lt;dir&gt;</code> | pasta do resultado, por omissão <code>build</code>; <b>é apagada e criada de novo em cada compilação</b> |
| <code>--inline-css</code> | coloca os estilos locais dentro do HTML |
| <code>--inline-js</code> | coloca os scripts locais dentro do HTML |
| <code>--inline-all</code> | as duas coisas ao mesmo tempo |
| <code>--generate-index</code> | cria um <code>index.html</code> simples se não houver HTML |
| <code>--no-hash</code> | mantém todos os nomes; necessário em sites com service worker |
| <code>--no-hash-for &lt;list&gt;</code> | mantém os nomes dos ficheiros cujo caminho contém uma das palavras, por exemplo <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | só comprime o JavaScript, sem codificar nem mudar nomes |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | o mesmo para ficheiros cujo caminho contém uma das palavras, por exemplo <code>vendor,jquery</code> |
| <code>--version, --help</code> | versão e ajuda |

## A partir do seu código

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Todas as opções estão na <a href="API.md">descrição da API</a> (em inglês).

## Definições

Coloque <code>obfuscator.json</code> ao lado do seu <code>package.json</code> se quiser desligar alguma coisa. Por omissão está tudo ligado:

```json
{
  "compact": true,
  "removeComments": true,
  "encodeStrings": true,
  "renameLocals": true
}
```

## Quanto diminui

Medido com a versão 0.0.5 em ficheiros do npm, antes do gzip:

| Ficheiro | Antes | <code>--skip-obfuscation</code> | Por omissão |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

As cadeias codificadas ocupam mais espaço. Um site com muito texto pode até ficar maior. Se o tamanho importa mais do que a ofuscação, use <code>--skip-obfuscation</code>.

## Convém saber

- A ofuscação só torna o código mais difícil de ler. Não o protege: nunca guarde palavras-passe ou chaves num site.
- Recebem hash os ficheiros CSS, JS, PNG, JPG, GIF, SVG e WebP. Os caminhos escritos como texto simples, como <code>fetch('img/a.png')</code> ou <code>new Worker('w.js')</code>, não são alterados, por isso esses ficheiros não serão encontrados. A compilação avisa; <code>--no-hash-for</code> mantém esses nomes, e um site com service worker precisa de <code>--no-hash</code>. JSON, tipos de letra e outros ficheiros mantêm o nome.
- O TypeScript é compilado sem verificação de tipos; para isso use <code>tsc --noEmit</code>. <code>.tsx</code> não é suportado, e os imports têm de terminar em <code>.js</code>.
- Os ficheiros com <code>eval</code>, <code>with</code> ou decoradores são publicados sem compressão, com um aviso.

## Desenvolvimento

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm test` | testes do motor |
| `npm run test:e2e` | uma aplicação compilada num navegador real; execute uma vez <code>npx playwright install chromium</code> |
| `npm run lint` | estilo do código |
| `npm run build` | compilação da página de demonstração a partir de <code>src/</code> |

Mais sobre as verificações: <a href="TESTING.md">docs/TESTING.md</a>. Se algo não funcionar: <a href="TROUBLESHOOTING.md">docs/TROUBLESHOOTING.md</a> (em inglês).

## Estrutura

```text
bin/              o comando
lib/              o motor: build() e os passos da compilação
lib/transform/    compressão de HTML, CSS e JavaScript
src/, tools/      página de demonstração
test/             testes
docs/             documentação, traduções desta página, arquivo
.github/          verificações em cada push
```

## Autor e licença

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. O projeto é distribuído sob a <a href="../LICENSE">GNU GPL v3</a>.

Encontrou um problema? <a href="https://github.com/d9911/obf-minify-build/issues">Comunique-o</a>.
