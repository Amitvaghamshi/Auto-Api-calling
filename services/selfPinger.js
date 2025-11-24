const fetch = require("node-fetch");

const SELF_ENDPOINTS = ["/health", "/hello", "/kemcho"];

async function pingSelfAPIs(baseUrl) {
  console.log(`\n🔄 Pinging SELF backend: ${baseUrl}`);

  for (const route of SELF_ENDPOINTS) {
    const url = `${baseUrl}${route}`;

    try {
      const res = await fetch(url);
      console.log(
        `   🔁 SELF GET ${url} → ${res.status}`
      );
    } catch (err) {
      console.error(`   ❌ Self call failed: ${url} → ${err.message}`);
    }
  }
}

module.exports = { pingSelfAPIs };
