import asyncio
import json
import os
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = os.path.join(ROOT, "voice-script.json")
VOICE = "de-DE-TanjaNeural"

async def main():
    with open(SCRIPT, encoding="utf-8") as f:
        config = json.load(f)
    for video in config["videos"]:
        out_dir = os.path.join(ROOT, video["id"], "assets", "audio")
        os.makedirs(out_dir, exist_ok=True)
        for seg in video["segments"]:
            out = os.path.join(out_dir, seg["id"] + ".mp3")
            communicate = edge_tts.Communicate(seg["text"], VOICE)
            await communicate.save(out)
            print("wrote", video["id"], seg["id"], os.path.getsize(out))
            await asyncio.sleep(0.2)

asyncio.run(main())
