require("dotenv").config();
const express = require("express");
const { pingExternalAPIs } = require("./services/externalPinger");
const { pingSelfAPIs } = require("./services/selfPinger");

const app = express();

// Read environment variables
const PORT = process.env.PORT || 3000;
const EXTERNAL_ENDPOINTS = process.env.ENDPOINTS ? process.env.ENDPOINTS.split(",") : [];
const EXTERNAL_BASE_URL = process.env.BACKEND_URL;
const SELF_BASE_URL = process.env.CURRENT_BACKEND_URL;

// --- VALIDATION ---
if (!EXTERNAL_BASE_URL) {
  console.error("❌ BACKEND_URL missing in .env");
  process.exit(1);
}
if (!SELF_BASE_URL) {
  console.error("❌ CURRENT_BACKEND_URL missing in .env");
  process.exit(1);
}
if (EXTERNAL_ENDPOINTS.length === 0) {
  console.warn("⚠️ No ENDPOINTS found in .env (external ping list is empty)");
}

// --- INTERVAL SETTINGS ---
const FIVE_MIN = 5 * 60 * 1000;// 5 minutes in milliseconds

// --- HEALTH ROUTES ---
app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.get("/hello", (req, res) => {
  res.json({ message: "Hello from server", time: new Date().toISOString() });
});

app.get("/kemcho", (req, res) => {
  res.json({ message: "Maja ma!", time: new Date().toISOString() });
});

// --- MAIN CYCLIC CALL ---
async function callAll() {
  console.log(`\n⏳ [${new Date().toISOString()}] Starting scheduled pings...`);

  await pingExternalAPIs(EXTERNAL_BASE_URL, EXTERNAL_ENDPOINTS);
  await pingSelfAPIs(SELF_BASE_URL);

  console.log(`✅ [${new Date().toISOString()}] Ping cycle completed\n`);
}

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 External Backend: ${EXTERNAL_BASE_URL}`);
  console.log(`🔁 Self Backend: ${SELF_BASE_URL}`);

  callAll(); // immediate call
  setInterval(callAll, FIVE_MIN); // scheduled calls
});
//AUTO