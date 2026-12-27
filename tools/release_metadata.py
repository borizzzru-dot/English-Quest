"""Create release assets only after CI has verified the APK's signing certificate."""
import hashlib
import json
import os
import pathlib
import re
import shutil
import sys
import zipfile
import io
from verify_voice_assets import validate

ROOT = pathlib.Path(__file__).resolve().parents[1]
APP_ID = "ru.borizzzru.englishquestkids"
gradle = (ROOT / "app/build.gradle.kts").read_text(encoding="utf-8")
def value(pattern):
    found = re.findall(pattern, gradle, flags=re.MULTILINE)
    if len(found) != 1:
        raise SystemExit(f"Missing or ambiguous Gradle value: {pattern}")
    return found[0]
name = value(r'^\s*versionName\s*=\s*"([0-9]+\.[0-9]+\.[0-9]+)"\s*$')
code = int(value(r'^\s*versionCode\s*=\s*([0-9]+)\s*$'))
package = value(r'^\s*applicationId\s*=\s*"([^"]+)"\s*$')
if package != APP_ID or not 0 < code <= 2147483647:
    raise SystemExit("Invalid applicationId or versionCode")
if len(sys.argv) != 2 or sys.argv[1] != "v" + name:
    raise SystemExit("Release tag does not match app versionName")
cert = os.environ.get("EQ_VERIFIED_CERT_SHA256", "").lower()
if not re.fullmatch(r"[a-f0-9]{64}", cert):
    raise SystemExit("Verified APK certificate fingerprint is required")
apk = ROOT / "app/build/outputs/apk/release/app-release.apk"
if not apk.is_file() or not 0 < apk.stat().st_size <= 100 * 1024 * 1024:
    raise SystemExit("Signed APK missing or too large")
out = ROOT / "release"
out.mkdir(exist_ok=True)
target = out / "english-quest-kids.apk"
shutil.copyfile(apk, target)
with target.open("rb") as f:
    digest = hashlib.file_digest(f, "sha256").hexdigest()
manifest = {
    "packageName": package,
    "versionCode": code,
    "versionName": name,
    "sha256": digest,
    "size": target.stat().st_size,
    "certificateSha256": cert,
}
(out / "update.json").write_text(json.dumps(manifest, separators=(",", ":")) + "\n", encoding="utf-8")
www = ROOT / "app/src/main/assets/www"
if not (www / "index.html").is_file():
    raise SystemExit("Missing local offline web index")
app_js = (www / "app.js").read_text(encoding="utf-8")
web_version = re.findall(r'const CURRENT_VERSION\s*=\s*"([0-9]+\.[0-9]+\.[0-9]+)"', app_js)
if web_version != [name]:
    raise SystemExit("Web CURRENT_VERSION must match Gradle versionName and release tag.")
voice_pack = validate(ROOT)
web_name = f"English_Quest_Web_v{name}.zip"
with zipfile.ZipFile(out / web_name, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for p in sorted(www.rglob("*")):
        if p.is_symlink():
            raise SystemExit(f"Symlink rejected in web assets: {p.name}")
        if p.is_file() and not any(part.startswith(".") for part in p.relative_to(www).parts):
            z.write(p, p.relative_to(www).as_posix())
    # The standalone browser bundle needs expanded audio files at the same relative paths.
    with zipfile.ZipFile(io.BytesIO(voice_pack)) as audio:
        for entry in sorted(audio.namelist()):
            if entry in z.namelist():
                raise SystemExit("Duplicate offline audio path")
            z.writestr(entry, audio.read(entry))

print(f"Prepared signed APK, update manifest and {web_name}")
