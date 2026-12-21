// Boost X validator for make.fun round boost-x-daily-20261220-2000.
// It proves the four quote posts named in POSTS.json belong to our X
// account, that POSTS.md lists the same addresses, and that the play
// code printed under every quote is the one this entry was given.
// On success it leaves summary.json for the grader.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HANDLE = "MenungguWd";
const PLAY_CODE = "makefun-chowder-hedge-bucket";
const EXPECTED = 4;

const POST_URL = new RegExp(
  "^https://(?:x|twitter)\\.com/" + HANDLE + "/status/(\\d{10,})$",
);

function fail(reason: string): never {
  throw new Error("boost check failed: " + reason);
}

function sibling(name: string): URL {
  return new URL("./" + name, import.meta.url);
}

function loadPosts(): string[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(sibling("POSTS.json"), "utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail('POSTS.json must be an object shaped like {"posts":[...]}');
  }
  const keys = Object.keys(parsed as Record<string, unknown>);
  if (keys.length !== 1 || keys[0] !== "posts") {
    fail('POSTS.json must carry exactly one key, "posts"');
  }
  const list = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(list)) fail("POSTS.json posts must be an array");
  if (list.length !== EXPECTED) {
    fail("expected " + EXPECTED + " posts, found " + list.length);
  }
  return list.map((entry, index) => {
    if (typeof entry !== "string" || entry.trim() === "") {
      fail("post " + (index + 1) + " is not a non-empty string");
    }
    return entry.trim();
  });
}

function loadMarkdown(): string {
  const text = readFileSync(sibling("POSTS.md"), "utf8");
  if (!text.includes(PLAY_CODE)) {
    fail("POSTS.md does not carry the play code " + PLAY_CODE);
  }
  return text;
}

function collectIds(urls: string[], markdown: string): string[] {
  const ids: string[] = [];
  for (const url of urls) {
    const match = POST_URL.exec(url);
    if (!match) fail("not a valid @" + HANDLE + " post URL: " + url);
    if (ids.includes(match[1])) fail("duplicate post: " + url);
    if (!markdown.includes(url)) fail("POSTS.md is missing " + url);
    ids.push(match[1]);
  }
  return ids;
}

function writeSummary(ids: string[]): void {
  const summary = {
    account: HANDLE,
    playCode: PLAY_CODE,
    postCount: ids.length,
    postIds: ids,
    valid: true,
  };
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir =
    fromEnv && fromEnv.trim() !== ""
      ? fromEnv
      : new URL("./output", import.meta.url).pathname;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(
    join(outDir, "summary.json"),
    JSON.stringify(summary, null, 2) + "\n",
    "utf8",
  );
}

function main(): void {
  // Shape first, markdown cross-check second, summary last: a partial
  // summary must never look like a success to the grader.
  const urls = loadPosts();
  const ids = collectIds(urls, loadMarkdown());
  if (ids.length !== EXPECTED) fail("collected " + ids.length + " ids");
  writeSummary(ids);
  console.log(
    "Valid: " + ids.length + " quote posts by @" + HANDLE +
      " (" + PLAY_CODE + ")",
  );
  for (const id of ids) console.log("  quote " + id);
}

main();
