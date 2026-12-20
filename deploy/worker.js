// Serves the static site from ./public. Plain http and the bare domain
// sarchiotta.com get a 301 to https://www.sarchiotta.com, same path and query.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const apex = url.hostname === 'sarchiotta.com';
    if (apex || (url.protocol === 'http:' && url.hostname === 'www.sarchiotta.com')) {
      url.hostname = 'www.sarchiotta.com';
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
