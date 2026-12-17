// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Formula: "[Name], [specific leak] costing [company] ~$[amount]/mo — [fix] in [timeframe]?"
Example: "Maya, 3 broken checkout links costing Northwind ~$4,200/mo — fixed in 2 days?"`;

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}

const words = entry.trim().split(/\s+/).length;
if (entry.length > 280 || words >= 40) {
  throw new Error(`entry too long: ${entry.length} characters, ${words} words`);
}
console.log(entry);
console.log(`characters: ${entry.length}`);
console.log(`words: ${words}`);
