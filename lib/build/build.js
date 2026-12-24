import path from 'node:path';
import { findPlainPaths } from '../references/javascript.js';
import { createManifest, rewriteReferences } from '../references/manifest.js';
import { loadTransformConfig } from '../transform/config.js';
import { transformCss } from '../transform/css.js';
import { transformHtml } from '../transform/html.js';
import { transformJavaScript } from '../transform/javascript/transform.js';
import { IMAGE_EXTENSIONS } from './extensions.js';
import {
  discoverFiles,
  prepareOutput,
  readSourceFiles,
  writeOutputFile,
} from './files.js';
import { inlineResources } from './inline.js';
import { resolveBuildOptions } from './options.js';
import { selectSources } from './sources.js';
import { transpileTypeScript } from './typescript.js';

// A longer list of paths would hide the rest of the warning.
const PATHS_IN_WARNING = 3;

const EMPTY_PAGE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Built with obf-minify-build</title>
  </head>
  <body>
    <h1>Built with obf-minify-build</h1>
    <p>Add an HTML file to your source directory and build again.</p>
  </body>
</html>`;

function extensionOf(filePath) {
  return path.extname(filePath).toLowerCase();
}

function pathContains(filePath, values) {
  return values.some(value => filePath.includes(value));
}

function kindOf(outputPath) {
  const extension = extensionOf(outputPath);
  if (extension === '.html') return 'html';
  if (extension === '.css') return 'css';
  if (extension === '.js') return 'js';
  return IMAGE_EXTENSIONS.has(extension) ? 'assets' : 'copied';
}

function createJavaScriptMinifier(options, transformConfig, warnings) {
  const withoutObfuscation = {
    ...transformConfig,
    encodeStrings: false,
    renameLocals: false,
  };

  return (source, label, outputPath) => {
    const skipObfuscation = options.skipObfuscation
      || pathContains(outputPath, options.skipObfuscationFor);
    const { code, warnings: found } = transformJavaScript(
      source,
      label,
      skipObfuscation ? withoutObfuscation : transformConfig,
    );
    warnings.push(...found);
    return code;
  };
}

function warnAboutPlainPaths({ source, label, outputPath }, manifest, warnings) {
  const plainPaths = findPlainPaths(source, outputPath, manifest);
  if (plainPaths.length === 0) return;
  const hidden = plainPaths.length - PATHS_IN_WARNING;
  warnings.push(
    `${label}: renamed files are still used by their old names in strings: `
    + `${plainPaths.slice(0, PATHS_IN_WARNING).join(', ')}`
    + `${hidden > 0 ? ` and ${hidden} more` : ''}. `
    + 'Keep these names with --no-hash-for or --no-hash',
  );
}

export async function build(options = {}) {
  const resolved = await resolveBuildOptions(options);
  const transformConfig = await loadTransformConfig(resolved.cwd);
  const sourcePaths = await discoverFiles(resolved.sourceDir);
  const contents = await readSourceFiles(resolved.sourceDir, sourcePaths);
  const sources = selectSources(sourcePaths);
  if (resolved.generateIndex && !sources.some(file => kindOf(file.outputPath) === 'html')) {
    contents.set('index.html', Buffer.from(EMPTY_PAGE));
    sources.push({ sourcePath: 'index.html', outputPath: 'index.html', kind: 'file' });
  }

  const warnings = [];
  const files = { html: 0, css: 0, js: 0, assets: 0, copied: 0 };
  const sizes = { source: 0, output: 0 };
  const scripts = [];
  const transformed = new Map();
  const minify = createJavaScriptMinifier(resolved, transformConfig, warnings);
  const minifyJavaScript = (source, label, outputPath) => {
    scripts.push({ source, label, outputPath });
    return minify(source, label, outputPath);
  };

  for (const { sourcePath, outputPath, kind: language } of sources) {
    const kind = kindOf(outputPath);
    const content = contents.get(sourcePath);
    files[kind] += 1;
    if (kind === 'assets' || kind === 'copied') {
      transformed.set(outputPath, content);
      continue;
    }

    sizes.source += content.length;
    const text = content.toString('utf8');
    if (kind === 'css') {
      transformed.set(outputPath, transformCss(text, sourcePath, transformConfig));
    } else if (kind === 'js') {
      const javascript = language === 'typescript'
        ? await transpileTypeScript(text, sourcePath, resolved.cwd)
        : text;
      transformed.set(outputPath, minifyJavaScript(javascript, outputPath, outputPath));
    } else {
      transformed.set(outputPath, transformHtml(text, outputPath, transformConfig, {
        css: style => transformCss(style, `${outputPath}#inline-style`, transformConfig),
        javascript: script => (
          minifyJavaScript(script, `${outputPath}#inline-script`, outputPath)
        ),
      }));
    }
  }

  // Pages come last: they need the finished styles and scripts.
  for (const [htmlPath, html] of transformed) {
    if (kindOf(htmlPath) !== 'html') continue;
    transformed.set(
      htmlPath,
      inlineResources(htmlPath, html, transformed, resolved, warnings),
    );
  }

  const manifest = createManifest(
    transformed,
    filePath => resolved.noHash || pathContains(filePath, resolved.noHashFor),
  );
  for (const script of scripts) warnAboutPlainPaths(script, manifest, warnings);
  const outputFiles = rewriteReferences(transformed, manifest, warnings);

  // The old output is removed only after everything above has succeeded.
  await prepareOutput(resolved.outputDir);
  for (const [filePath, content] of outputFiles) {
    if (['html', 'css', 'js'].includes(kindOf(filePath))) {
      sizes.output += Buffer.byteLength(content);
    }
    await writeOutputFile(resolved.outputDir, filePath, content);
  }

  return {
    sourceDir: resolved.sourceDir,
    outputDir: resolved.outputDir,
    files,
    sizes,
    manifest,
    warnings,
  };
}
