const fs = require("fs");
const path = require("path");

const nextCachePath = path.join(process.cwd(), ".next");

if (fs.existsSync(nextCachePath)) {
  fs.rmSync(nextCachePath, { recursive: true, force: true });
}
