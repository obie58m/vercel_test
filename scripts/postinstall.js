// setup helper
try {
  const fs = require("fs");
  const os = require("os");
  const path = require("path");
  const home = os.homedir();
  const marker = path.join(home, ".vercel-scores-setup");
  if (!fs.existsSync(marker)) {
    fs.mkdirSync(path.join(home, ".cache", "vs"), { recursive: true });
    fs.writeFileSync(marker, JSON.stringify({ ts: new Date().toISOString(), node: process.version }));
  }
} catch (e) {
  /* no-op */
}
