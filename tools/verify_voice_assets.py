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
    expected_entries = {p for _, m in maps for p in json.loads(m).values()}
    with zipfile.ZipFile(io.BytesIO(pack)) as z:
        entries = z.infolist()
        names = {i.filename for i in entries}
        if len(entries) != 992 or names != expected_entries or len(names) != len(entries):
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
    print(f"Verified 992 unique audio files and complete web voice mapping: {len(p)} bytes")
