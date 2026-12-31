// The site's own copy of the sheet, for previews and for pasting into a server's App custom CSS. It is whatever tv.css was
// when the site was last deployed, so it can change under you. Installs use the tag address in the README
// (raw.githubusercontent.com/miraclx/aio-tv/v1.0.1/tv.css): a pinned version only changes when someone chooses the next one.
import sheet from '../tv.css';
import next from '../next.css'; // a test build, for trying the next version on one profile before it is released

const HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, HEAD, OPTIONS',
  'content-type': 'text/css; charset=utf-8',
  'cache-control': 'public, max-age=300',
  'x-content-type-options': 'nosniff',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/tv.css' && url.pathname !== '/next.css') return env.ASSETS.fetch(request);
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: HEADERS});
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', {status: 405, headers: {...HEADERS, 'content-type': 'text/plain'}});
    }
    const body = url.pathname === '/next.css' ? next : sheet;
    return new Response(request.method === 'HEAD' ? null : body, {headers: {...HEADERS, ...(body === next ? {'cache-control': 'no-store'} : {})}});
  },
};
