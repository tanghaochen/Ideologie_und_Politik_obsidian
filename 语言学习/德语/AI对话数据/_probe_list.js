const fs=require("node:fs"),p=require("node:path");const r=p.join(process.env.DSH_INSTALL_DIR,"node_modules","ds-bot","src");console.log(fs.readdirSync(r).join("\n"));
