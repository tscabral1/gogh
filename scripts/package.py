"""Build after node scripts/build.mjs. Run from the repository root."""
from pathlib import Path
import hashlib
import json
import shutil
import subprocess
import tempfile
import zipfile


def digest(data):
    return hashlib.sha256(data).hexdigest()


def node(cwd, *args):
    return subprocess.check_output(["node", *args], cwd=cwd, encoding="utf8")


files = {p.as_posix(): p.read_bytes() for p in Path("dist").rglob("*") if p.is_file()}
release = json.loads(files["dist/release.json"])
expected = {"dist/" + name for name in (
    "GOGH.md", "GOGH-Lite.md", "install.mjs", "release.json", "Gogh-Helper.html"
)}
for name, sha in release["files"].items():
    path = "dist/.gogh/" + name
    assert digest(files[path]) == sha, path
    expected.add(path)
assert set(files) == expected
files["GUIDE.md"] = (Path("GUIDE.md").read_text(encoding="utf8").split(
    "## Maintain the skill")[0].rstrip() + "\n").encode()
files["CHANGELOG.md"] = Path("CHANGELOG.md").read_bytes()
files["README.md"] = Path("README.md").read_bytes().replace(
    b"](Gogh.zip)", b"](https://github.com/tscabral1/gogh/raw/HEAD/Gogh.zip)")
assert release["version"].encode() in files["README.md"]
assert release["version"].encode() in files["CHANGELOG.md"]
assert b"Neutral" in files["dist/GOGH-Lite.md"]
assert b"node .gogh/scripts/" not in files["dist/GOGH.md"]
files["SHA256SUMS"] = "".join(digest(data) + "  " + name + "\n"
                             for name, data in sorted(files.items())).encode()
with tempfile.TemporaryDirectory(prefix="gogh-validation-") as tmp:
    root = Path(tmp)
    archive = root / "Gogh.zip"
    with zipfile.ZipFile(archive, "w") as z:
        for name, data in sorted(files.items()):
            entry = zipfile.ZipInfo(name, (2026, 12, 17, 0, 0, 0))
            z.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None
        z.extractall(root)
        assert all((root / k).read_bytes() == v for k, v in files.items())
    installer = root / "dist/install.mjs"
    app = root / "Site with spaces"
    app.mkdir()
    node(app, installer, app, "codex", "claude", "gemini")
    node(app, installer, app, "--check")
    assert (app / "AGENTS.md").exists() and (app / "GEMINI.md").exists()
    cli = ".gogh/scripts/gogh.mjs"
    for key, choice in [("mode", "defaults"), ("palette", "yes"), ("accent", "no"),
                        ("icons", "Lucide"), ("profiles", "base")]:
        node(app, cli, "answer", key, choice)
    record = app / ".gogh/project/decisions.json"
    saved = record.read_bytes()
    node(app, installer, app)
    assert record.read_bytes() == saved
    assert len(json.loads(node(app, cli, "benchmark"))) == 100
    assert len(node(app, cli, "catalog").splitlines()) == 32
    assert not json.loads(node(app, cli, "lite"))["stop"]
    node(app, cli, "generate", "--out", "approved")
    node(app, cli, "audit", "approved/tokens.css")
    node(app, cli, "create", "button", "--out", "example")
    print(release["version"], len(files), digest(archive.read_bytes()))
    shutil.copyfile(archive, "Gogh.zip")
    assert archive.read_bytes() == Path("Gogh.zip").read_bytes()
