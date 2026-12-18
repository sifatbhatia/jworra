export function defaultsOn(request, productionHost) {
  return productionHost
    && request.cf?.country === "US"
    && request.headers.get("Sec-GPC") !== "1";
}

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (!response.headers.get("content-type")?.includes("text/html")) return response;

    const headers = new Headers(response.headers);
    headers.set("Cache-Control", "private, no-cache, no-store");
    headers.delete("ETag");
    headers.delete("Last-Modified");
    const html = new Response(response.body, { status: response.status, headers });
    const { hostname } = new URL(request.url);
    if (!defaultsOn(request, hostname === "www.jworra.com")) return html;
    return new HTMLRewriter()
      .on("html", { element(node) { node.setAttribute("data-analytics-default", "us"); } })
      .transform(html);
  },
};
