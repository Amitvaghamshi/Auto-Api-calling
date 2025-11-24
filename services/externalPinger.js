const fetch = require("node-fetch");

async function pingExternalAPIs(baseUrl, endpoints) {
  console.log(`\n📡 Pinging EXTERNAL backend: ${baseUrl}`);

  for (const ep of endpoints) {
    const url = `${baseUrl}${ep}`;

    try {
      const res = await fetch(url);
      console.log(
        `   🌐 GET ${url} → ${res.status}`
      );
    } catch (err) {
      console.error(`   ❌ Error calling ${url}: ${err.message}`);
    }
  }
}

module.exports = { pingExternalAPIs };
