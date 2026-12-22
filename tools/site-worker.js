/* PULSE site Worker for Freebuff Sites: static assets + real 404 status + clean URLs + privacy headers. */
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

function secure(response, { notFound = false, head = false } = {}) {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  const ct = headers.get('content-type') || '';
  if (ct.includes('text/html')) headers.set('Content-Security-Policy', CSP);
  return new Response(head ? null : response.body, {
    status: notFound ? 404 : response.status,
    statusText: notFound ? 'Not Found' : response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isRead = request.method === 'GET' || request.method === 'HEAD';
    const head = request.method === 'HEAD';

    // Old German privacy path: permanent redirect to /de/datenschutz.
    if ((url.pathname === '/de/privacy' || url.pathname === '/de/privacy/' || url.pathname === '/de/privacy.html') && isRead) {
      return new Response(null, { status: 301, headers: { Location: new URL('/de/datenschutz' + url.search, url).toString() } });
    }

    let response = await env.ASSETS.fetch(request);
    // robots.txt and the IndexNow key file are always plain text.
    if (response.status === 200 && /\.txt$/i.test(url.pathname)) {
      const txtHeaders = new Headers(response.headers);
      txtHeaders.set('Content-Type', 'text/plain; charset=utf-8');
      response = new Response(head ? null : response.body, { status: 200, statusText: 'OK', headers: txtHeaders });
    }
    if ((url.pathname === '/404.html' || url.pathname === '/404') && response.status === 200) {
      return secure(response, { notFound: true, head });
    }
    if (response.status !== 404 || !isRead) return secure(response, { head });

    // Clean URLs: /features -> /features.html, /foo/ -> /foo/index.html
    if (url.pathname !== '/' && !/\.[a-zA-Z0-9]+$/.test(url.pathname)) {
      const alt = new URL(url);
      alt.pathname = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname + '.html';
      if (alt.pathname !== '/404.html') {
        const retry = await env.ASSETS.fetch(new Request(alt.toString(), { method: request.method, headers: request.headers }));
        if (retry.status === 200) return secure(retry, { head });
      }
    }

    // Real 404 status with the styled PULSE 404 page.
    try {
      const pageUrl = new URL('/404.html', url.origin);
      const page = await env.ASSETS.fetch(new Request(pageUrl.toString(), { method: 'GET' }));
      if (page.status === 200) {
        const headers = new Headers(page.headers);
        headers.delete('content-length');
        headers.delete('content-encoding');
        headers.delete('etag');
        return secure(new Response(page.body, { status: 200, headers }), { notFound: true, head });
      }
    } catch (_) { /* fall through to the plain 404 */ }

    return new Response(head ? null : 'Not found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
    });
  },
};
