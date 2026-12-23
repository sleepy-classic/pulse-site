/* Tiny _headers reader for the local check server, mirroring Cloudflare Static Assets.
   Only the flat rule form used by this site is supported:
   /path/with/* (exact or one or more *) followed by indented "Header: value" lines. */
export function parseHeaders(text) {
  const rules = [];
  let current = null;
  for (const raw of String(text || '').split(/\r?\n/)) {
    if (!raw.trim() || /^\s*#/.test(raw)) continue;
    if (/^\s/.test(raw)) {
      if (!current) continue;
      const i = raw.indexOf(':');
      if (i < 0) continue;
      const key = raw.slice(0, i).trim().toLowerCase();
      const value = raw.slice(i + 1).trim();
      if (key && value) current.headers[key] = value;
    } else {
      const pattern = raw.trim();
      if (!pattern.startsWith('/')) { current = null; continue; }
      current = { pattern, headers: {} };
      rules.push(current);
    }
  }
  return rules;
}

export function headerRuleMatches(pattern, pathname) {
  const clean = String(pathname || '/').split('?')[0].split('#')[0];
  const re = new RegExp('^' + pattern.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$');
  return re.test(clean);
}

export function headersFor(rules, pathname) {
  const out = {};
  for (const rule of rules || []) {
    if (headerRuleMatches(rule.pattern, pathname)) Object.assign(out, rule.headers);
  }
  return out;
}

export function headerRuleFor(rules, pathname) {
  const found = (rules || []).filter((rule) => headerRuleMatches(rule.pattern, pathname));
  return found.length ? found[found.length - 1] : null;
}
