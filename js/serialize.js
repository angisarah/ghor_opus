/* ═══════════════════════════════════════════════════════════
   serialize.js — turns an array of stories/programs back into
   a readable data file (stories-data.js / program-data.js).
   Used by the admin page; also runnable from Node.
═══════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

  function str(value) {
    // Long or multi-line text → template literal, so the file stays readable by hand.
    if (value.includes('\n') || value.length > 160) {
      return '`' + value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
    }
    return JSON.stringify(value);
  }

  function isFlat(obj) {
    return Object.values(obj).every(v => v === null || typeof v !== 'object') &&
      JSON.stringify(obj).length < 110;
  }

  function ser(value, indent) {
    const pad = '  '.repeat(indent);
    const padIn = '  '.repeat(indent + 1);
    if (value === null || value === undefined) return 'null';
    if (typeof value === 'string') return str(value);
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    if (Array.isArray(value)) {
      if (!value.length) return '[]';
      if (value.every(v => typeof v !== 'object' || v === null) && JSON.stringify(value).length < 100) {
        return '[' + value.map(v => ser(v, 0)).join(', ') + ']';
      }
      return '[\n' + value.map(v => padIn + ser(v, indent + 1)).join(',\n') + '\n' + pad + ']';
    }
    const keys = Object.keys(value).filter(k => value[k] !== undefined);
    if (!keys.length) return '{}';
    const key = k => (IDENT.test(k) ? k : JSON.stringify(k));
    if (isFlat(value)) {
      return '{ ' + keys.map(k => key(k) + ': ' + ser(value[k], 0)).join(', ') + ' }';
    }
    return '{\n' + keys.map(k => padIn + key(k) + ': ' + ser(value[k], indent + 1)).join(',\n') + '\n' + pad + '}';
  }

  const HEADERS = {
    STORIES_DATA: 'Stories & news shown on index.html, stories.html and emergency-detail.html',
    PROGRAMS_DATA: 'Programs shown on what-we-do.html and emergency-detail2.html'
  };

  function serializeDataFile(varName, items) {
    return [
      '// ═══════════════════════════════════════════════════════════',
      '//  ' + (HEADERS[varName] || varName),
      '//  Edit with admin.html — or by hand, keeping valid JavaScript.',
      '//  In section bodies, the word IMAGE_GALLERY marks where the',
      '//  photo gallery appears.',
      '// ═══════════════════════════════════════════════════════════',
      '',
      'window.' + varName + ' = ' + ser(items, 0) + ';',
      ''
    ].join('\n');
  }

  /**
   * Read a data file back into an array WITHOUT executing it (no eval):
   * parses the JavaScript literal after "=" — objects, arrays, strings
   * ('…', "…", `…` without ${}), numbers, true/false/null, comments,
   * unquoted keys and trailing commas.
   */
  function parseDataFile(text) {
    let i = text.indexOf('=');
    if (i < 0) throw new Error('No "=" found — is this a data file?');
    i++;
    const n = text.length;
    const fail = msg => {
      const line = text.slice(0, i).split('\n').length;
      throw new Error(msg + ' (line ' + line + ')');
    };
    const skip = () => {
      for (;;) {
        while (i < n && /\s/.test(text[i])) i++;
        if (text.startsWith('//', i)) { while (i < n && text[i] !== '\n') i++; continue; }
        if (text.startsWith('/*', i)) { const e = text.indexOf('*/', i + 2); if (e < 0) fail('Unclosed comment'); i = e + 2; continue; }
        return;
      }
    };
    const ESCAPES = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', 0: '\0' };
    const string = () => {
      const q = text[i++];
      let out = '';
      while (i < n && text[i] !== q) {
        let c = text[i++];
        if (q === '`' && c === '$' && text[i] === '{') fail('Template expressions ${…} are not allowed');
        if (c === '\\') {
          c = text[i++];
          if (c === 'u') { out += String.fromCharCode(parseInt(text.substr(i, 4), 16)); i += 4; continue; }
          if (c === 'x') { out += String.fromCharCode(parseInt(text.substr(i, 2), 16)); i += 2; continue; }
          if (c === '\n') continue;
          out += ESCAPES[c] !== undefined ? ESCAPES[c] : c;
          continue;
        }
        if (q !== '`' && c === '\n') fail('Line break inside a quoted string');
        out += c;
      }
      if (text[i] !== q) fail('Unclosed string');
      i++;
      return out;
    };
    const value = () => {
      skip();
      const c = text[i];
      if (c === '[') {
        i++;
        const arr = [];
        for (;;) {
          skip();
          if (text[i] === ']') { i++; return arr; }
          arr.push(value());
          skip();
          if (text[i] === ',') i++;
          else if (text[i] !== ']') fail('Expected , or ]');
        }
      }
      if (c === '{') {
        i++;
        const obj = {};
        for (;;) {
          skip();
          if (text[i] === '}') { i++; return obj; }
          let key;
          if (text[i] === '"' || text[i] === "'") key = string();
          else {
            const m = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(text.slice(i, i + 200));
            if (!m) fail('Expected a property name');
            key = m[0];
            i += key.length;
          }
          skip();
          if (text[i] !== ':') fail('Expected : after "' + key + '"');
          i++;
          if (key !== '__proto__') obj[key] = value();
          skip();
          if (text[i] === ',') i++;
          else if (text[i] !== '}') fail('Expected , or }');
        }
      }
      if (c === '"' || c === "'" || c === '`') return string();
      const m = /^(true|false|null|-?\d+(\.\d+)?)/.exec(text.slice(i, i + 40));
      if (!m) fail('Unexpected character "' + (c || 'end of file') + '"');
      i += m[0].length;
      return m[1] === 'true' ? true : m[1] === 'false' ? false : m[1] === 'null' ? null : Number(m[0]);
    };
    const result = value();
    if (!Array.isArray(result)) fail('Expected a list [ … ]');
    return result;
  }

  const api = { serializeDataFile, parseDataFile };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GHORSerialize = api;
})(typeof window !== 'undefined' ? window : globalThis);
