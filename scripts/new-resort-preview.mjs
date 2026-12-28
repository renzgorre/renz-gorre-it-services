// Makes a sample booking site with a resort's own name on it:
//   npm run preview:resort -- "Resort Name" "Barangay, City"
import fs from "node:fs";

const [name, location] = process.argv.slice(2);
if (!name) {
  console.error('Usage: npm run preview:resort -- "Resort Name" "Barangay, City"');
  process.exit(1);
}
const folder = new URL("../src/data/previews/", import.meta.url);
const base = JSON.parse(fs.readFileSync(new URL("hot-spring-resort.json", folder), "utf8"));
const slug = name
  .normalize("NFD")
  .toLowerCase()
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");
const file = new URL(`${slug}.json`, folder);
if (fs.existsSync(file)) {
  console.error(`${slug}.json already exists. Edit that file instead.`);
  process.exit(1);
}
const preview = { ...base, slug, businessName: name, location: location ?? base.location };
fs.writeFileSync(file, `${JSON.stringify(preview, null, 2)}\n`);
console.log(`Made src/data/previews/${slug}.json. Put in the resort's real prices, hours and amenities, then deploy.`);
console.log(`Link to send: https://renzgorre.com/preview/${slug}?utm_source=outreach`);
