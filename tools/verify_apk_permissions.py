"""Fail CI if app permissions expand beyond network and AndroidX internal receiver guard."""
import re
import sys

lines = sys.stdin.read()
package = re.search(r"^package: (\S+)$", lines, re.M)
if not package:
    sys.exit("APK package is missing")
name = package.group(1)
if name not in {"ru.borizzzru.englishquestkids", "ru.borizzzru.englishquestkids.debug"}:
    sys.exit("Unexpected package: " + name)
permissions = set(re.findall(r"^uses-permission[^:]*: name='([^']+)'", lines, re.M))
allowed = {"android.permission.INTERNET", name + ".DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION"}
if "android.permission.INTERNET" not in permissions or not permissions <= allowed:
    sys.exit("Unexpected permissions: " + repr(permissions))
print("Expected APK permissions verified")
