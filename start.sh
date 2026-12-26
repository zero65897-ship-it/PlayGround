#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
/usr/bin/time -p mkdir -p dist
/usr/bin/time -p cp index.html dist/index.html
/usr/bin/time -p node -e 'const fs=require("node:fs");const path=require("node:path");const output=process.env.OPENCODE_WEB_DIR||process.cwd();fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,"deployment-output.json"),JSON.stringify({project:process.cwd(),directory:path.resolve("dist")}))'
/usr/bin/time -p env PORT="${PORT:-3000}" node server.mjs dist
