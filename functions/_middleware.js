/**
 * Ethno Trip middleware for Cloudflare Pages.
 *
 * Enforces canonical host: https://ethnotrip.blues.ru
 * - http → https
 * - www.ethnotrip.blues.ru → ethnotrip.blues.ru
 */
export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  const isHttp = url.protocol === "http:";
  const isWww = url.hostname.startsWith("www.");

  if (isHttp || isWww) {
    const canonical = new URL(request.url);
    canonical.protocol = "https:";
    if (isWww) canonical.hostname = url.hostname.slice(4);
    return Response.redirect(canonical.toString(), 301);
  }

  return context.next();
}
