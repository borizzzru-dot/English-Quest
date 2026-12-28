"""Check compact voice pack integrity, paths, and exact offline JS mapping."""
from pathlib import Path
import hashlib
import io
import json
import re
import zipfile

def validate(root: Path):
    parts = sorted((root / "app/voice-assets-parts").glob("part-*.bin"))
    if not 1 <= len(parts) <= 64 or [p.name for p in parts] != [f"part-{i:04d}.bin" for i in range(len(parts))] \
            or any(p.is_symlink() or not p.is_file() or not 0 < p.stat().st_size <= 2 * 1024 * 1024 for p in parts) \
            or sum(p.stat().st_size for p in parts) > 32 * 1024 * 1024:
        raise ValueError("Invalid or missing voice parts")
    pack = b"".join(p.read_bytes() for p in parts)
    expected = (root / "app/voice-assets.sha256").read_text().strip()
    actual = hashlib.sha256(pack).hexdigest()
    if not re.fullmatch(r"[a-f0-9]{64}", expected) or actual != expected:
        raise ValueError("Voice archive checksum mismatch")
    www = root / "app/src/main/assets/www"
    if (www / "audio").exists():
        raise ValueError("Duplicate audio source directory present")
    voices = (www / "voices.js").read_text(encoding="utf-8")
    maps = re.findall(r"const NEURAL_(EN|RU)\s*=\s*(\{.*?\});", voices, re.S)
    if sorted(x[0] for x in maps) != ["EN", "RU"]:
        raise ValueError("Invalid embedded voice manifests")
    voice_maps = {language: json.loads(raw) for language, raw in maps}
    expected_entries = {p for m in voice_maps.values() for p in m.values()}
    spotlight = (www / "spotlight.js").read_text(encoding="utf-8")
    groups = json.loads(re.search(r"const SPOTLIGHT_RAW=(.*?);\s*$", spotlight, re.S).group(1))
    keys = set()
    def speech_key(text):
        return re.sub(r"[^\w']+", " ", text.lower().replace("’", "'").replace("ё", "е").replace("_", " ")).strip()
    if {g[0] for g in groups} != {"Starter", "1", "2", "3", "4", "5"}:
        raise ValueError("Incomplete Spotlight module coverage")
    for module, title, emoji, lines in groups:
        for line in lines.splitlines():
            fields = line.split("|")
            if len(fields) != 7 or any(not f.strip() for f in fields):
                raise ValueError("Malformed Spotlight card")
            _, word, syllables, ipa, ru, example, example_ru = fields
            if word.lower() in keys or not re.fullmatch(r"[A-Za-z]+(?:[ '-][A-Za-z]+)*", word):
                raise ValueError(f"Duplicate or invalid Spotlight word: {word}")
            keys.add(word.lower())
            for lang, texts in (("EN", [word, example, *syllables.split("·"), *example.split()]),
                                ("RU", [ru, example_ru])):
                for text in texts:
                    k = speech_key(text)
                    if k and k not in voice_maps[lang]:
                        raise ValueError(f"Missing {lang} recording for Spotlight card: {text}")
    if len(keys) != 330:
        raise ValueError(f"Wrong Spotlight word count: {len(keys)}")
    with zipfile.ZipFile(io.BytesIO(pack)) as z:
        entries = z.infolist()
        names = {i.filename for i in entries}
        if len(entries) != 2293 or names != expected_entries or len(names) != len(entries):
            raise ValueError(f"Wrong voice entry count or mapping coverage: {len(entries)}, {len(expected_entries)}")
        if any(i.is_dir() or not re.fullmatch(r"audio/(en|ru)/[0-9]{4}\.mp3", i.filename)
               or not 0 < i.file_size <= 2 * 1024 * 1024 for i in entries):
            raise ValueError("Unsafe archive entry")
        if sum(i.file_size for i in entries) > 32 * 1024 * 1024 or z.testzip() is not None:
            raise ValueError("Oversized or corrupt voice archive")
    return pack

if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    p = validate(root)
    print(f"Verified 2293 unique audio files and complete web voice mapping: {len(p)} bytes")
