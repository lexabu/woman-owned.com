// Submits every sitemap URL to IndexNow once the production deploy is live.
// Best-effort: always exits 0 so it can never block anything.
const HOST = "www.woman-owned.com";
const KEY = "0443c1c78ea5a205654c83ebd41928be";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDeploy() {
  for (let attempt = 0; attempt < 20; attempt++) {
    try {
      const res = await fetch(KEY_LOCATION, { cache: "no-store" });
      if (res.ok && (await res.text()).trim() === KEY) return true;
    } catch {
      // not reachable yet
    }
    await sleep(15_000);
  }
  return false;
}

async function main() {
  if (!(await waitForDeploy())) {
    console.log("Key file not live after ~5 minutes; skipping IndexNow.");
    return;
  }
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urlList.length === 0) {
    console.log("Sitemap had no URLs; skipping IndexNow.");
    return;
  }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });
  console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${res.status}`);
}

main().catch((err) => console.log(`IndexNow failed: ${err}`));
