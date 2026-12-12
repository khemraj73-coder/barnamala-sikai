#!/usr/bin/env python3
"""Build offline Nepali learning clips with the CC0 Chitwan Piper voice."""
from __future__ import annotations

import json
import urllib.request
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content" / "ne" / "starter.json"
OUT = ROOT / "src" / "assets" / "audio"
MODEL_DIR = ROOT / ".cache" / "piper-ne"
MODEL = MODEL_DIR / "ne_NP-chitwan-medium.onnx"
CONFIG = MODEL_DIR / "ne_NP-chitwan-medium.onnx.json"
BASE = "https://huggingface.co/rhasspy/piper-voices/resolve/main/ne/ne_NP/chitwan/medium"
ASSETS = {
    MODEL: f"{BASE}/ne_NP-chitwan-medium.onnx",
    CONFIG: f"{BASE}/ne_NP-chitwan-medium.onnx.json",
}


def download(path: Path, url: str) -> None:
    if path.exists() and path.stat().st_size > 100:
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": "BarnamalaSikai-AudioBuilder/1.0"})
    with urllib.request.urlopen(request, timeout=120) as response, path.open("wb") as target:
        target.write(response.read())


def main() -> None:
    from piper import PiperVoice

    for path, url in ASSETS.items():
        download(path, url)

    pack = json.loads(CONTENT.read_text(encoding="utf-8"))
    voice = PiperVoice.load(str(MODEL))
    OUT.mkdir(parents=True, exist_ok=True)
    files: dict[str, str] = {}
    for group in ("letters", "numbers", "words"):
        for item in pack.get(group, []):
            if item.get("verified") is not True:
                continue
            item_id = item.get("id", "")
            text = item.get("value", "")
            if not item_id or not text or any(ch not in "abcdefghijklmnopqrstuvwxyz0123456789-" for ch in item_id):
                raise ValueError(f"Invalid audio item: {item_id!r}")
            target = OUT / f"{item_id}.wav"
            with wave.open(str(target), "wb") as wav_file:
                voice.synthesize_wav(text, wav_file)
            if target.stat().st_size <= 44:
                raise RuntimeError(f"Empty audio output for {item_id}")
            files[item_id] = f"./src/assets/audio/{target.name}"

    manifest = {
        "schemaVersion": 1,
        "voice": {
            "name": "Chitwan Nepali",
            "language": "ne-NP",
            "engine": "Piper TTS",
            "datasetLicense": "CC0-1.0",
            "dataset": "https://github.com/OHF-Voice/voice-datasets",
            "model": "https://huggingface.co/rhasspy/piper-voices",
            "attribution": "Nepali Chitwan voice by the Piper voice community; dataset released under CC0."
        },
        "files": files
    }
    (OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {len(files)} offline Nepali audio clips with Chitwan voice.")


if __name__ == "__main__":
    main()
