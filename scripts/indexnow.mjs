// Submits every sitemap URL to IndexNow. Run after a successful production deployment.
// Best-effort: always exits 0 so it can never block anything.
const HOST = "www.woman-owned.com";
const KEY = "0443c1c78ea5a205654c83ebd41928be";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const TIMEOUT = () => AbortSignal.timeout(15_000);

async function main() {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`, { signal: TIMEOUT() })).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1])
    .filter((u) => URL.canParse(u) && new URL(u).host === HOST);
  if (urlList.length === 0) {
    console.log("Sitemap had no URLs; skipping IndexNow.");
    return;
  }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    signal: TIMEOUT(),
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });
  console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${res.status}`);
}

main().catch((err) => console.log(`IndexNow failed: ${err}`));
