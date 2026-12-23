/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const source = fs.readFileSync(path.join(__dirname, "../src/lib/capabilities.ts"), "utf8");
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const context = { exports: {} };
vm.runInNewContext(javascript, context, { filename: "capabilities.js" });
const { services, teamGroups, engagementModels, technologyGroups } = context.exports;
if (services.length !== 13 || engagementModels.length !== 8 || teamGroups.length !== 7) throw new Error("Unexpected structured content count");
const output = path.join(__dirname, "../deliverables/corporate/capabilities-source.json");
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify({ services, teamGroups, engagementModels, technologyGroups }, null, 2));
console.log(output);
