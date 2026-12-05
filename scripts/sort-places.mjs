import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const geojsonPath = path.resolve(__dirname, "../src/geojson.ts");
const checkOnly = process.argv.includes("--check");

const content = fs.readFileSync(geojsonPath, "utf8");
const eol = content.includes("\r\n") ? "\r\n" : "\n";

const featuresMarker = '"features": [';
const headerEnd = content.indexOf(featuresMarker);
if (headerEnd === -1) {
    throw new Error(`Could not find ${featuresMarker} in ${geojsonPath}`);
}

const bodyStart = headerEnd + featuresMarker.length;
const footerStart = content.lastIndexOf("]");
if (footerStart === -1 || footerStart <= bodyStart) {
    throw new Error(`Could not find closing bracket for features in ${geojsonPath}`);
}

const header = content.slice(0, bodyStart);
const body = content.slice(bodyStart, footerStart);
const footer = content.slice(footerStart);

// Extract each top-level feature object block verbatim
const blocks = [];
let depth = 0;
let start = -1;
let inSingle = false;
let inDouble = false;
let inTemplate = false;
let escape = false;

for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (escape) {
        escape = false;
        continue;
    }
    if (ch === "\\" && (inSingle || inDouble || inTemplate)) {
        escape = true;
        continue;
    }
    if (!inDouble && !inTemplate && ch === "'") {
        inSingle = !inSingle;
        continue;
    }
    if (!inSingle && !inTemplate && ch === '"') {
        inDouble = !inDouble;
        continue;
    }
    if (!inSingle && !inDouble && ch === "`") {
        inTemplate = !inTemplate;
        continue;
    }
    if (inSingle || inDouble || inTemplate) continue;

    if (ch === "{") {
        if (depth === 0) start = i;
        depth++;
    } else if (ch === "}") {
        depth--;
        if (depth === 0) {
            blocks.push(body.slice(start, i + 1));
        }
    }
}

function extractStringProp(block, propName) {
    const re = new RegExp(`['"]${propName}['"]\\s*:\\s*(?:'([^']*)'|"([^"]*)"|\`([^\`]*)\`)`);
    const match = block.match(re);
    if (!match) return null;
    return (match[1] ?? match[2] ?? match[3]).trim();
}

const items = blocks.map((block, index) => {
    const place = extractStringProp(block, "place");
    if (!place) {
        throw new Error(`Feature at index ${index} is missing a string 'place' property`);
    }
    const sortBy = extractStringProp(block, "sortBy");
    if (!sortBy) {
        throw new Error(`Feature "${place}" (index ${index}) is missing a 'sortBy' property ("Country, City[, Additional Specificity]")`);
    }
    return {
        place,
        sortBy,
        segments: sortBy.split(",").map((s) => s.trim()),
        block,
        index,
    };
});

const collator = new Intl.Collator("en", { sensitivity: "base" });

const sorted = [...items].sort((a, b) => {
    const len = Math.min(a.segments.length, b.segments.length);
    for (let i = 0; i < len; i++) {
        const cmp = collator.compare(a.segments[i], b.segments[i]);
        if (cmp !== 0) return cmp;
    }
    if (a.segments.length !== b.segments.length) {
        return a.segments.length - b.segments.length;
    }
    const byPlace = collator.compare(a.place, b.place);
    if (byPlace !== 0) return byPlace;
    return a.index - b.index;
});

const newContent =
    header +
    sorted.map((item) => item.block).join("," + eol + "    ") +
    "," +
    eol +
    "    " +
    footer;

if (checkOnly) {
    if (newContent !== content) {
        console.error("src/geojson.ts is not sorted. Run `npm run sort-places` to sort it.");
        process.exit(1);
    }
    console.log(`src/geojson.ts is properly sorted (${sorted.length} places).`);
    process.exit(0);
}

fs.writeFileSync(geojsonPath, newContent, "utf8");
console.log(`Sorted ${sorted.length} places in src/geojson.ts.`);
