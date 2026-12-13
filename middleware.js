// Aroma Hub (aromahub.studio): this whole project is the hub, on every host it is served from.
// /            -> the hub entrance (aromahub.html)
// /admin       -> the admin page (aromahub-admin.html)
// /r/*         -> rooms and their assets
// /api/*       -> comments, room photos and timed lyrics (api/*.js, kept in the project's Vercel Blob store)
// /<project>   -> open project page r/<project>.html (or the room named in ALIAS)
// Anything else is a 404 by design.

// Friendly addresses for rooms that were published under a random slug.
const ALIAS = { yummis: '4spd88sciw6fss8jpdw3vx', egymap: 'tin5cbfttzvdu6uujdc6wb' };
// Public short links to a show inside a room folder. These redirect (not rewrite) so the page's
// relative paths (../img, ../fonts, ../opening …) resolve inside its own folder.
const SHOW = { vs7: '/r/vs7/smart/sv7', vs7film: '/r/vs7/film/film', vs7videos: '/r/vs7/dl/videos' };
const API = ['/api/notes', '/api/media', '/api/lyrics'];

const notFound = () =>
  new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
const rewrite = (request, to) =>
  new Response(null, { headers: { 'x-middleware-rewrite': new URL(to, request.url).toString() } });

export default function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  if (path === '/package.json' || path === '/package-lock.json' || path === '/README.md') return notFound();

  if (path === '/') return rewrite(request, '/aromahub');
  if (path === '/admin') return rewrite(request, '/aromahub-admin');
  if (path === '/aromahub' || path === '/aromahub-admin') return;
  if (path.startsWith('/r/')) return;
  if (API.includes(path)) return;
  const m = path.match(/^\/([a-z0-9][a-z0-9-]{1,40})$/);
  if (m && Object.prototype.hasOwnProperty.call(SHOW, m[1])) {
    const to = new URL(SHOW[m[1]], request.url);
    to.search = url.search;
    return Response.redirect(to.toString(), 302);
  }
  if (m) return rewrite(request, '/r/' + (ALIAS[m[1]] || m[1]));
  return notFound();
}
