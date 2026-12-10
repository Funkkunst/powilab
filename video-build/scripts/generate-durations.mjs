import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const videoRoot = path.resolve(root, "video-build");
const videos = ["was-ist-politik", "bundestag", "markt-und-preis", "europa", "grundrechte", "geld"];
const rows = [];

for (const video of videos) {
  const dir = path.join(videoRoot, video, "assets", "audio");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mp3")).sort();
  for (const file of files) {
    const out = execFileSync("ffprobe", [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "default=noprint_wrappers=1:nokey=1",
      path.join(dir, file)
    ], { encoding: "utf8" }).trim();
    rows.push({ video, id: path.basename(file, ".mp3"), seconds: Number(Number(out).toFixed(3)) });
    console.log(video, path.basename(file), out);
  }
}

fs.writeFileSync(path.join(videoRoot, "audio-durations.json"), JSON.stringify(rows, null, 2), "utf8");
console.log("wrote", rows.length, "durations");
