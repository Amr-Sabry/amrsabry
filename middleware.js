// aromahub.studio is a separate front door: on that host only the hub exists.
// Every other host is left exactly as it was, except that the hub's pages are not served there.
const HUB_HOSTS = ['aromahub.studio', 'www.aromahub.studio'];
// Friendly addresses for rooms that were published under a random slug.
const ALIAS = { yummis: '4spd88sciw6fss8jpdw3vx', egymap: 'tin5cbfttzvdu6uujdc6wb' };
// Public short links to a show inside a room folder. These redirect (not rewrite) so the page's
// relative paths (../img, ../fonts, ../opening …) resolve inside its own folder.
const SHOW = { vs7: '/r/vs7/smart/sv7', vs7film: '/r/vs7/film/film', vs7videos: '/r/vs7/dl/videos' };
const notFound = () =>
  new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
const rewrite = (request, to) =>
  new Response(null, { headers: { 'x-middleware-rewrite': new URL(to, request.url).toString() } });

export default function middleware(request) {
  const url = new URL(request.url);
  const host = (request.headers.get('host') || '').toLowerCase().split(':')[0];
  const path = url.pathname.replace(/\/+$/, '') || '/';
  if (path === '/package.json' || path === '/package-lock.json') return notFound();   // build files, not pages
  if (path.startsWith('/cnn/_build')) return notFound();                              // CNNBA page generator + icon sources

  if (HUB_HOSTS.includes(host)) {
    if (path === '/') return rewrite(request, '/aromahub');
    if (path === '/admin') return rewrite(request, '/aromahub-admin');
    if (path === '/aromahub' || path === '/aromahub-admin') return;
    if (path.startsWith('/r/')) return;                       // rooms and their assets
    if (path === '/api/notes') return;                        // comments left on rooms (api/notes.js)
    if (path === '/api/media') return;                        // photos a room's settings page edits online (api/media.js)
    if (path === '/api/lyrics') return;                       // timed song lines a room's timeline editor saves online (api/lyrics.js)
    const m = path.match(/^\/([a-z0-9][a-z0-9-]{1,40})$/);    // open project pages: /<project> is r/<project>.html
    if (m && Object.prototype.hasOwnProperty.call(SHOW, m[1])) {
      const to = new URL(SHOW[m[1]], request.url);
      to.search = url.search;
      return Response.redirect(to.toString(), 302);
    }
    if (m) return rewrite(request, '/r/' + (ALIAS[m[1]] || m[1]));
    return notFound();
  }
  if (path === '/aromahub' || path === '/aromahub.html' || path === '/aromahub-admin' || path === '/aromahub-admin.html' || path.startsWith('/r/') || path === '/api' || path.startsWith('/api/')) return notFound();
}
