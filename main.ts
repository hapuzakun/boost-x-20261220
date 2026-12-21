// Boost X entry for make.fun — boost-x-daily-20261220-2000
// Four liked @makefunai originals, each quote-posted from @MenungguWd
// with the play code makefun-chowder-hedge-bucket. See POSTS.md.

export const slug = "boost-x-daily-20261220-2000";
export const playCode = "makefun-chowder-hedge-bucket";
export const xHandle = "@MenungguWd";

export const posts = [
  {
    original: "https://x.com/makefunai/status/2134749998021759123",
    quote: "https://x.com/MenungguWd/status/2134927666117812372",
    angle: "Agent Use Cases curation as a $1,800/mo business",
  },
  {
    original: "https://x.com/makefunai/status/2134561673784774671",
    quote: "https://x.com/MenungguWd/status/2134928188287684678",
    angle: "SpaceJump one-person Mac tool and Rego in plain JavaScript",
  },
  {
    original: "https://x.com/makefunai/status/2134494021510918246",
    quote: "https://x.com/MenungguWd/status/2134928530307981321",
    angle: "CodeSpring $250K ARR before the first developer",
  },
  {
    original: "https://x.com/makefunai/status/2134386836470653401",
    quote: "https://x.com/MenungguWd/status/2134928875138486512",
    angle: "Tiny Harvest cozy farming niche, $43,834 first year",
  },
] as const;

console.log(`${slug}: ${posts.length} quote posts by ${xHandle}`);
for (const post of posts) console.log(post.angle, "->", post.quote);
