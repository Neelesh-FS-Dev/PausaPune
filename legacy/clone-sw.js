// Answers every request from the saved files, so URLs that scripts build at runtime work.
const map = fetch("_clone/map.json").then(r => r.json());
const scope = new URL(registration.scope);
const loose = map.then(m => {
  const out = {};
  for (const [url, file] of Object.entries(m.urls)) out[url.split("?")[0]] ??= file;
  return out;
});
const names = map.then(m => {
  const out = {};
  for (const file of Object.keys(m.types)) out[file.split("/").pop()] ??= file;
  return out;
});
addEventListener("install", () => skipWaiting());
addEventListener("activate", e => e.waitUntil(clients.claim()));
addEventListener("fetch", e => e.respondWith(e.request.mode === "navigate" ? page(e.request) : serve(e.request)));

// Serves each page at its original address, which a static file server cannot do for /about.
async function page(req) {
  const m = await map, url = new URL(req.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return fetch(req);
  const path = url.pathname.slice(scope.pathname.length) + url.search;
  const file = m.pages[path];
  if (file) return new Response(await (await fetch(fileUrl(file))).blob(), {headers: {"content-type": "text/html"}});
  const other = path.endsWith("/") ? path.slice(0, -1) : path + "/";
  return other in m.pages ? Response.redirect(new URL(other, scope)) : fetch(req);
}

const fileUrl = file => new URL(file.split("/").map(encodeURIComponent).join("/"), scope);

async function find(m, req, key) {
  if (req.method === "GET") return m.urls[key] ?? (await loose)[key.split("?")[0]];
  const bodies = m.posts[req.method + " " + key];
  if (bodies) return bodies[await req.clone().text()] ?? Object.values(bodies)[0];
}

async function serve(req) {
  const m = await map, url = new URL(req.url);
  url.hash = "";
  const local = url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
  const path = local ? url.pathname.slice(scope.pathname.length) : "";
  if (path === "_clone/map.json") return fetch(req);
  const key = local ? new URL(path + url.search, m.start).href : url.href;
  let file = await find(m, req, key);
  const name = decodeURIComponent(path);
  if (!file && local && name in m.types) file = name;
  // a script in js/ importing "../chunks/a.js" means js/a.js now. shortcut: matches by file name, so two
  // files with one name could swap; upgrade to resolving against the importing script if that ever happens
  if (!file && local) file = (await names)[name.split("/").pop()];
  if (!file) return local ? fetch(req) : new Response("", {status: 404, statusText: "not in clone"});
  // saved CSS has relative links, which only work from where it is saved, not its original address
  if (!local && (m.types[file] || "").includes("css")) return Response.redirect(fileUrl(file));
  const res = await fetch(fileUrl(file));
  if (!res.ok) return res;
  const blob = await res.blob();
  const headers = {...m.headers[file], "content-type": m.types[file] || blob.type, "accept-ranges": "bytes"};
  const range = /bytes=(\d+)-(\d*)/.exec(req.headers.get("range") || "");
  if (!range) return new Response(blob, {headers});
  const from = +range[1], to = range[2] ? +range[2] + 1 : blob.size;
  headers["content-range"] = `bytes ${from}-${to - 1}/${blob.size}`;  // Safari will not play video without this
  return new Response(blob.slice(from, to), {status: 206, headers});
}
