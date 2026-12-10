import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const envPath = path.resolve(root, "..", "Film", ".env");
const scriptPath = path.resolve(root, "video-build", "voice-script.json");

function readEnv(file) {
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)$/);
    if (m) out[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

const env = readEnv(envPath);
const apiKey = env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error("ELEVENLABS_API_KEY missing in " + envPath);
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(scriptPath, "utf8"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const video of config.videos) {
  const dir = path.resolve(root, "video-build", video.id, "assets", "audio");
  fs.mkdirSync(dir, { recursive: true });

  for (const segment of video.segments) {
    const out = path.join(dir, segment.id + ".mp3");
    if (fs.existsSync(out) && fs.statSync(out).size > 1000) {
      console.log("skip", video.id, segment.id, fs.statSync(out).size);
      continue;
    }

    const url = "https://api.elevenlabs.io/v1/text-to-speech/" +
      encodeURIComponent(config.voiceId) + "?output_format=mp3_44100_128";

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
      },
      body: JSON.stringify({
        text: segment.text,
        model_id: config.model,
        voice_settings: {
          stability: 0.42,
          similarity_boost: 0.8,
          style: 0.15,
          use_speaker_boost: true
        }
      })
    });

    if (!res.ok) {
      const body = await res.text();
      console.error("FAILED", video.id, segment.id, res.status, body.slice(0, 500));
      process.exit(1);
    }

    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(out, buf);
    console.log("wrote", video.id, segment.id, buf.length);
    await sleep(450);
  }
}

console.log("done");
