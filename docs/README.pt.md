<p align="center"><img src="../src/assets/favicon.svg" width="112" alt=""></p>

<h1 align="center">obf-minify-build</h1>

<p align="center"><a href="../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.ja.md">日本語</a> · <b>Português</b> · <a href="README.ro.md">Română</a> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

<p align="center"><img alt="Node.js 18+" src="https://img.shields.io/badge/Node.js%2018%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="JavaScript ESM" src="https://img.shields.io/badge/JavaScript%20ESM-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"> <img alt="HTML" src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-B36B00?style=for-the-badge&amp;logo=svg&amp;logoColor=white"> <img alt="JSON" src="https://img.shields.io/badge/JSON-000000?style=for-the-badge&amp;logo=json&amp;logoColor=white"></p>

<p align="center"><img alt="Windows" src="https://img.shields.io/badge/Windows-0078D4?style=for-the-badge&amp;logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTIgMmg5LjV2OS41SDJ6TTEyLjUgMkgyMnY5LjVoLTkuNXpNMiAxMi41aDkuNVYyMkgyek0xMi41IDEyLjVIMjJWMjJoLTkuNXoiLz48L3N2Zz4%3D&amp;logoColor=white"> <img alt="macOS" src="https://img.shields.io/badge/macOS-000000?style=for-the-badge&amp;logo=apple&amp;logoColor=white"> <img alt="Linux" src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&amp;logo=linux&amp;logoColor=black"> <img alt="0 dependencies" src="https://img.shields.io/badge/0%20dependencies-0B6B3F?style=for-the-badge"> <img alt="CLI + API" src="https://img.shields.io/badge/CLI%20%2B%20API-4B5563?style=for-the-badge&amp;logo=gnubash&amp;logoColor=white"> <img alt="9 languages" src="https://img.shields.io/badge/9%20languages-8B3B9B?style=for-the-badge"></p>

<p align="center">Prepara um site estático para publicação: comprime HTML, CSS e JavaScript, dá a cada ficheiro um nome com hash e corrige todas as ligações. Um comando, sem dependências.</p>

<p align="center"><a href="https://d9911.github.io/obf-minify-build/?lang=pt"><b>Experimente no navegador</b></a> · <a href="https://www.npmjs.com/package/obf-minify-build">Pacote npm</a> · <a href="GUIDE.md">Guia</a> · <a href="../CHANGELOG.md">Alterações</a> · <a href="https://d9911.org/">Site do autor</a></p>

<p align="center"><a href="https://www.npmjs.com/package/obf-minify-build"><img alt="npm" src="https://img.shields.io/npm/v/obf-minify-build?logo=npm&amp;color=cb3837"></a> <a href="https://www.npmjs.com/package/obf-minify-build"><img alt="Downloads" src="https://img.shields.io/npm/dt/obf-minify-build?color=007048"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml"><img alt="Check" src="https://github.com/d9911/obf-minify-build/actions/workflows/check.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml"><img alt="Release" src="https://github.com/d9911/obf-minify-build/actions/workflows/release.yml/badge.svg"></a> <a href="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/d9911/obf-minify-build/actions/workflows/pages.yml/badge.svg"></a> <a href="../LICENSE"><img alt="GPL v3" src="https://img.shields.io/badge/license-GPL%20v3-a42e2b?logo=gnu"></a></p>

<p align="center"><img src="demo.gif" width="900" alt="O comando constrói um pequeno site, os ficheiros recebem nomes com hash e o código fica mais curto"></p>

## ✨ O que faz

<table>
<tr>
<td width="33%" valign="top"><h3>🗜️ Comprime</h3>remove comentários e espaços de HTML, CSS e JavaScript, incluindo o código dentro da página</td>
<td width="33%" valign="top"><h3>🔗 Hash e ligações</h3><code>app.js</code> passa a <code>app.90dc6c31.js</code>, e as ligações em HTML, CSS, imports e no manifesto web são corrigidas</td>
<td width="33%" valign="top"><h3>♻️ Cache fiável</h3>quando um ficheiro muda, os que o usam também recebem um nome novo, e o navegador nunca mistura versões</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>👀 Pré-visualização local</h3><code>--serve</code> mostra o site pronto num endereço local e compila-o de novo quando muda um ficheiro</td>
<td width="33%" valign="top"><h3>🟦 TypeScript</h3>compila ficheiros <code>.ts</code> se o TypeScript estiver instalado no seu projeto</td>
<td width="33%" valign="top"><h3>🛟 Cauteloso</h3>o código que não consegue ler com segurança fica igual, e aparece um aviso</td>
</tr>
</table>

## 🚀 Início rápido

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

## 🎛️ Opções

| Opção | O que faz |
|---|---|
| <code>--src &lt;dir&gt;</code> | pasta com os ficheiros de origem, por omissão <code>src</code> |
| <code>--out &lt;dir&gt;</code> | pasta do resultado, por omissão <code>build</code>; <b>é apagada e criada de novo em cada compilação</b> |
| <code>--watch</code> | compila de novo após cada alteração |
| <code>--serve</code> | mostra o site pronto no navegador e compila de novo após cada alteração |
| <code>--port &lt;number&gt;</code> | porta para <code>--serve</code>, por omissão <code>8080</code> |
| <code>--inline-css</code> | coloca os estilos locais dentro do HTML |
| <code>--inline-js</code> | coloca os scripts locais dentro do HTML |
| <code>--inline-all</code> | as duas coisas ao mesmo tempo |
| <code>--generate-index</code> | cria um <code>index.html</code> simples se não houver HTML |
| <code>--no-hash</code> | mantém todos os nomes; necessário em sites com service worker |
| <code>--no-hash-for &lt;list&gt;</code> | mantém os nomes dos ficheiros cujo caminho contém uma das palavras, por exemplo <code>sw.js,img/</code> |
| <code>--skip-obfuscation</code> | só comprime o JavaScript, sem codificar nem mudar nomes |
| <code>--skip-obfuscation-for &lt;list&gt;</code> | o mesmo para ficheiros cujo caminho contém uma das palavras, por exemplo <code>vendor,jquery</code> |
| <code>--version, --help</code> | versão e ajuda |

## 🧩 A partir do seu código

```js
import { build } from 'obf-minify-build';

const result = await build({ src: 'src', out: 'dist' });

console.log(result.sizes);    // { source: 609, output: 526 }
console.log(result.manifest); // { 'js/app.js': 'js/app.90dc6c31.js', … }
console.log(result.warnings); // []
```

Mais opções, limites e respostas a erros frequentes: <a href="GUIDE.md">guia</a> (em inglês).

## 📉 Quanto diminui

Medido com a versão 0.0.5 em ficheiros do npm, antes do gzip:

| Ficheiro | Antes | <code>--skip-obfuscation</code> | Por omissão |
|---|---:|---:|---:|
| jquery 4.1.0 | 259,071 B | 128,764 B (−50%) | 139,766 B (−46%) |
| lodash 4.18.1 | 545,945 B | 149,234 B (−73%) | 148,848 B (−73%) |
| d3 7.9.2 | 594,963 B | 420,848 B (−29%) | 484,648 B (−19%) |
| bootstrap.css 5.3.9 | 280,620 B | 237,165 B (−15%) | 237,165 B (−15%) |

As cadeias codificadas ocupam mais espaço. Um site com muito texto pode até ficar maior. Se o tamanho importa mais do que a ofuscação, use <code>--skip-obfuscation</code>.

## 📌 Convém saber

- A ofuscação só torna o código mais difícil de ler. Não o protege: nunca guarde palavras-passe ou chaves num site.
- Recebem hash os ficheiros CSS, JS, PNG, JPG, GIF, SVG e WebP. Os caminhos escritos como texto simples, como <code>fetch('img/a.png')</code> ou <code>new Worker('w.js')</code>, não são alterados, por isso esses ficheiros não serão encontrados. A compilação avisa; <code>--no-hash-for</code> mantém esses nomes, e um site com service worker precisa de <code>--no-hash</code>. JSON, tipos de letra e outros ficheiros mantêm o nome.
- O TypeScript é compilado sem verificação de tipos; para isso use <code>tsc --noEmit</code>. <code>.tsx</code> não é suportado, e os imports têm de terminar em <code>.js</code>.
- Os ficheiros com <code>eval</code>, <code>with</code> ou decoradores são publicados sem compressão, com um aviso.

## 🛠️ Desenvolvimento

```bash
git clone https://github.com/d9911/obf-minify-build.git
cd obf-minify-build
npm install
```

| | |
|---|---|
| `npm run example` | o exemplo de <code>examples/task-list</code> num endereço local |
| `npm test` | testes do motor |
| `npm run test:e2e` | uma aplicação compilada num navegador real; execute uma vez <code>npx playwright install chromium</code> |
| `npm run lint` | estilo do código |

## 🧪 Tecnologias e licenças

| Ferramenta | O que faz aqui | Licença |
|---|---|---|
| <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white"></a> | compila ficheiros <code>.ts</code> e verifica os tipos; só é instalado se for preciso | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://playwright.dev/"><img alt="Playwright" src="https://img.shields.io/badge/Playwright-2D6A4F?style=for-the-badge"></a> | abre o exemplo compilado num navegador real | <img alt="Apache 2.0" src="https://img.shields.io/badge/Apache%202.0-D22128?style=for-the-badge&amp;logo=apache&amp;logoColor=white"> |
| <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&amp;logo=eslint&amp;logoColor=white"></a> | verifica o JavaScript do projeto | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://stylelint.io/"><img alt="Stylelint" src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&amp;logo=stylelint&amp;logoColor=white"></a> | verifica o CSS | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://htmlhint.com/"><img alt="HTMLHint" src="https://img.shields.io/badge/HTMLHint-B45309?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></a> | verifica o HTML | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/Qard/onchange"><img alt="onchange" src="https://img.shields.io/badge/onchange-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"></a> | compila de novo a página do projeto durante a edição | <img alt="MIT" src="https://img.shields.io/badge/MIT-3DA639?style=for-the-badge&amp;logo=opensourceinitiative&amp;logoColor=white"> |
| <a href="https://github.com/simpals/onest"><img alt="Onest" src="https://img.shields.io/badge/Onest-4285F4?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> | texto da página do projeto | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |
| <a href="https://github.com/JetBrains/JetBrainsMono"><img alt="JetBrains Mono" src="https://img.shields.io/badge/JetBrains%20Mono-000000?style=for-the-badge&amp;logo=jetbrains&amp;logoColor=white"></a> | código na página do projeto | <img alt="SIL OFL 1.1" src="https://img.shields.io/badge/SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"> |

O pacote npm contém apenas código próprio. As ferramentas só são precisas para o desenvolvimento, e os tipos de letra são usados apenas na página do projeto; as licenças deles estão em <a href="../src/fonts">src/fonts</a>.

## ⚖️ Autor e licença

© 2024–2026 <a href="https://d9911.org/">Denis Gutsuliak</a>. O projeto é distribuído sob a <a href="../LICENSE">GNU GPL v3</a>.

<a href="../LICENSE"><img alt="License GPL v3" src="https://img.shields.io/badge/License%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts"><img alt="Fonts SIL OFL 1.1" src="https://img.shields.io/badge/Fonts%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="https://d9911.org/"><img alt="Author d9911.org" src="https://img.shields.io/badge/Author%20d9911.org-182132?style=for-the-badge"></a> <a href="https://github.com/d9911/obf-minify-build/issues/new/choose"><img alt="Report a problem" src="https://img.shields.io/badge/Report%20a%20problem-8B3B9B?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
