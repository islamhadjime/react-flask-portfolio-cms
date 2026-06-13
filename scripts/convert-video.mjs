import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const input = path.join(root, "public", "video.gif");
const output = path.join(root, "public", "video.mp4");

if (!ffmpegPath) {
  console.error("ffmpeg binary not found (ffmpeg-static)");
  process.exit(1);
}

if (!existsSync(input)) {
  console.error(`Input not found: ${input}`);
  process.exit(1);
}

console.log("Converting:", input);
console.log("Output:", output);

execFileSync(
  ffmpegPath,
  ["-i", input, "-movflags", "faststart", "-pix_fmt", "yuv420p", "-y", output],
  { stdio: "inherit" },
);

console.log("Done:", output);
