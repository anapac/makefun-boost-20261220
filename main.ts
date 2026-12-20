import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(dir, "POSTS.json"), "utf8")) as {
  posts: string[];
};
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(dir, "out");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "posts.txt"), data.posts.join("\n") + "\n");
console.log(`Sunday boost entry holds ${data.posts.length} post(s)`);
