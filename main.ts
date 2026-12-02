// Boost make.fun's newest posts on X — entry program.
//
// Reads POSTS.json from this repository's root, validates the list of the
// entrant's own X post addresses, and copies the file byte-for-byte into the
// output directory the grader mounts. Nothing is scored from what this
// program writes: the house reads POSTS.json from the repository and the
// posts themselves on X. This program only has to run twice, exit 0, and
// write the same bytes both times.
//
// Standard library only. No network. Deterministic.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)));
const POSTS_FILE = join(REPO_ROOT, "POSTS.json");

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return resolve(fromEnv);
  return "/output";
}

function fail(message: string): never {
  console.error(`boost-posts: ${message}`);
  process.exit(1);
}

function isPostAddress(value: unknown): value is string {
  if (typeof value !== "string") return false;
  // The house reads past a query or fragment after the id, and also reads
  // the /i/web/status/<id> form, so accept those too.
  const bare = value.split(/[?#]/, 1)[0];
  if (
    /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/.test(
      bare,
    )
  ) {
    return true;
  }
  return /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/i\/web\/status\/[0-9]+$/.test(
    bare,
  );
}

function main(): void {
  if (!existsSync(POSTS_FILE)) {
    fail(`POSTS.json not found at ${POSTS_FILE}`);
  }
  const raw = readFileSync(POSTS_FILE, "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("POSTS.json must be an object with a posts list");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must carry its addresses as {"posts": [...]}');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  }
  for (const post of posts) {
    if (!isPostAddress(post)) {
      fail(`not an X post address: ${String(post)}`);
    }
  }
  // One post of yours per make.fun post, and the house reads a post named
  // twice once: refuse a list that names the same real post twice in any
  // form. The placeholder address (status/0) is exempt: it stands in for
  // posts not made yet, and four copies of it must still validate.
  const seen = new Set<string>();
  for (const post of posts as string[]) {
    const key = post.split(/[?#]/, 1)[0].replace(/\/i\/web\/status\//, "/status/");
    if (key.endsWith("/status/0")) continue;
    if (seen.has(key)) {
      fail(`post named twice: ${post}`);
    }
    seen.add(key);
  }

  const out = outputDir();
  mkdirSync(out, { recursive: true });
  const dest = join(out, "POSTS.json");
  copyFileSync(POSTS_FILE, dest);
  console.log(`boost-posts: copied ${posts.length} post(s) to ${dest}`);
}

main();
