import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

function loadPosts(): PostsFile {
  const url = new URL("./POSTS.json", import.meta.url);
  const parsed = JSON.parse(readFileSync(url, "utf8")) as PostsFile;
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  return parsed;
}

function isStatusUrl(value: string): boolean {
  return /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(value);
}

const { posts } = loadPosts();
const valid = posts.filter(isStatusUrl);

console.log(`posts: ${valid.length}/${posts.length} valid`);
for (const post of valid) {
  console.log(post);
}

console.log(JSON.stringify({ count: valid.length, posts: valid }, null, 2));
