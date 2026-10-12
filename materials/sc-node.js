// Node runner: loads assets/sc-live.js exactly as the browser does and prints the canon as JSON.
// Compare with: python3 materials/sc_reference.py --compare py.json js.json
const path = require("path");
const repo = process.argv[2] || path.join(__dirname, "..");
const api = require(path.join(path.resolve(repo), "assets/sc-live.js"));
process.stdout.write(JSON.stringify(api.canon(), null, 1));
