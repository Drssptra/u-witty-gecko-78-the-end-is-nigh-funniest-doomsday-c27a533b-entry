import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The world ends Thursday, April 1st, 2027, when the universe admits the whole thing was an April Fools' prank and pulls the plug while everyone is still waiting for the punchline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${entry}\n`, "utf8");
chmodSync("/output/entry.txt", 0o644);
