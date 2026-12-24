// The build puts lib/transform/ here, so the page runs the engine of the package.
import { transformCss } from '../../engine/css.js';
import { transformHtml } from '../../engine/html.js';
import { transformJavaScript } from '../../engine/javascript/transform.js';
import { SAMPLES } from './samples.js';

const sizeOf = text => new TextEncoder().encode(text).length;

function compress(kind, source, config) {
  if (kind === 'css') return { code: transformCss(source, 'CSS', config), warnings: [] };
  if (kind === 'js') return transformJavaScript(source, 'JavaScript', config);

  const warnings = [];
  const code = transformHtml(source, 'HTML', config, {
    css: content => transformCss(content, 'CSS', config),
    javascript: content => {
      const result = transformJavaScript(content, 'JavaScript', config);
      warnings.push(...result.warnings);
      return result.code;
    },
  });
  return { code, warnings };
}

export function createPlayground({ root, translate }) {
  const find = name => root.querySelector(`[data-play="${name}"]`);
  const source = find('source');
  const result = find('result');
  const message = find('message');
  const switches = find('switches');
  const drafts = { ...SAMPLES };
  let kind = 'js';
  let language = 'en';

  function showSize(element, bytes, share) {
    element.style.setProperty('--size', `${Math.round(share * 100)}%`);
    const size = new Intl.NumberFormat(language, {
      style: 'unit',
      unit: 'byte',
      unitDisplay: 'long',
    }).format(bytes);
    const percent = new Intl.NumberFormat(language, {
      style: 'percent',
      signDisplay: 'exceptZero',
    }).format(share - 1);
    element.textContent = element === find('after') ? `${size} (${percent})` : size;
  }

  function render() {
    drafts[kind] = source.value;
    const config = {
      compact: true,
      removeComments: true,
      renameLocals: find('names').checked,
      encodeStrings: find('strings').checked,
    };
    let code;
    let note = '';
    try {
      const compressed = compress(kind, source.value, config);
      code = compressed.code;
      if (compressed.warnings.length > 0) note = translate('kept');
    } catch (error) {
      code = source.value;
      note = `${translate('unfinished')} ${error.message}`;
    }

    result.textContent = code;
    message.textContent = note;
    const before = sizeOf(source.value);
    const after = sizeOf(code);
    const widest = Math.max(before, after, 1);
    showSize(find('before'), before, before / widest);
    showSize(find('after'), after, after / Math.max(before, 1));
    find('after').style.setProperty('--size', `${(after / widest) * 100}%`);
  }

  function show(next) {
    kind = next;
    source.value = drafts[kind];
    switches.hidden = kind === 'css';
    render();
  }

  source.addEventListener('input', render);
  switches.addEventListener('change', render);
  find('kinds').addEventListener('change', event => show(event.target.value));

  return {
    start: () => show(find('kinds').querySelector(':checked').value),
    setLanguage(next) {
      language = next;
      render();
    },
  };
}
