"""Build an HTML source-code deposit for printing to PDF with Chromium."""

from __future__ import annotations

import hashlib
import html
import pathlib
import subprocess
from collections import Counter
from datetime import datetime, timezone


ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "tmp" / "pdfs" / "project-anu-source-code.html"
ROOTS = {"client", "server", "Medica", "Vol-conversion", "Vol-enhancement", "supabase", "terraform_"}
EXTENSIONS = {".js", ".jsx", ".ts", ".tsx", ".py", ".sql", ".mjs", ".cjs", ".sh", ".yml", ".yaml", ".tf", ".html", ".css", ".scss", ".json"}
EXCLUDED_PARTS = {"node_modules", "build", "dist", "coverage", "conversion_logs", "Nifti_files", "USVolume", "public", "certs", ".temp", "logs"}
SPECIAL_NAMES = {"Dockerfile", "Dockerfile.deploy", "Dockerfile.enhancement"}


def included(path: str) -> bool:
    parts = pathlib.PurePosixPath(path).parts
    name = parts[-1]
    if parts[0] not in ROOTS:
        return False
    if any(part in EXCLUDED_PARTS or part.startswith("build-") for part in parts):
        return False
    if pathlib.PurePosixPath(path).suffix.lower() not in EXTENSIONS and name not in SPECIAL_NAMES:
        return False
    if name == "package-lock.json" or "backup" in name.lower() or name.startswith(".env"):
        return False
    return (ROOT / path).is_file()


def main() -> None:
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).split(b"\0")
    paths = sorted(p.decode("utf-8", "surrogateescape") for p in tracked if p and included(p.decode("utf-8", "surrogateescape")))
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
    now = datetime.now(timezone.utc).strftime("%d %B %Y, %H:%M UTC")
    files = []
    for path in paths:
        raw = (ROOT / path).read_bytes()
        content = raw.decode("utf-8", "replace")
        files.append((path, content, len(raw), hashlib.sha256(raw).hexdigest()))
    counts = Counter(path.split("/")[0] for path in paths)
    line_count = sum(len(content.splitlines()) for _, content, _, _ in files)
    chunks = ["""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Project ANU - Complete Source Code</title>
<style>
@page { size: A4; margin: 17mm 14mm 17mm 14mm; @bottom-center { content: "Project ANU source code  |  Page " counter(page); font: 8pt Arial, sans-serif; color: #526174; } }
* { box-sizing: border-box; }
body { margin: 0; color: #172238; font: 10pt Arial, sans-serif; }
h1 { font-size: 27pt; line-height: 1.1; margin: 0 0 10mm; color: #15345d; }
h2 { font-size: 16pt; color: #15345d; margin: 0 0 5mm; }
.cover { break-after: page; padding-top: 29mm; }
.eyebrow { text-transform: uppercase; font-size: 10pt; letter-spacing: 2px; color: #3d648f; margin-bottom: 7mm; }
.rule { border-top: 2px solid #3d648f; margin: 9mm 0; }
.meta { border-collapse: collapse; width: 100%; margin-top: 10mm; }
.meta td { padding: 3mm 2mm; border-bottom: 1px solid #dce3ec; vertical-align: top; }
.meta td:first-child { width: 40mm; color: #526174; }
.note { margin-top: 10mm; color: #475569; line-height: 1.5; }
.index { break-after: page; }
.index table { width: 100%; border-collapse: collapse; font-size: 8pt; }
.index th { text-align: left; color: #526174; border-bottom: 1px solid #8fa4bd; padding: 2mm 1mm; }
.index td { border-bottom: 1px solid #e8edf3; padding: 1.6mm 1mm; overflow-wrap: anywhere; }
.index td:first-child { width: 12mm; color: #526174; }
.index td:last-child { width: 25mm; text-align: right; }
.file { break-before: page; }
.file h2 { font-size: 12pt; margin-bottom: 2mm; overflow-wrap: anywhere; }
.filemeta { color: #526174; font: 7.5pt Arial, sans-serif; border-bottom: 1px solid #9aabc0; padding-bottom: 3mm; margin-bottom: 4mm; overflow-wrap: anywhere; }
pre { font: 7pt/1.22 "Consolas", "Courier New", monospace; white-space: pre-wrap; overflow-wrap: anywhere; tab-size: 4; margin: 0; color: #14212f; }
</style></head><body>"""]
    chunks.append(f'<section class="cover"><div class="eyebrow">Source code deposit</div><h1>Project ANU<br>Complete Source Code</h1><div class="rule"></div><p>Prepared for submission to the India Copyright Office.</p><table class="meta"><tr><td>Repository commit</td><td>{commit}</td></tr><tr><td>Prepared</td><td>{now}</td></tr><tr><td>Included files</td><td>{len(files):,} authored text files</td></tr><tr><td>Source lines</td><td>{line_count:,}</td></tr><tr><td>Project areas</td><td>{", ".join(f"{html.escape(k)} ({v})" for k, v in sorted(counts.items()))}</td></tr></table><p class="note">This document reproduces the selected tracked source files in path order. Each file begins on a new page and lists its SHA-256 hash. Installed dependencies, compiled builds, binary assets, logs, backups, and generated output are excluded. File text is decoded as UTF-8 for printing; hashes refer to the original file bytes.</p></section>')
    chunks.append('<section class="index"><h2>File index</h2><table><thead><tr><th>No.</th><th>Repository path</th><th>Bytes</th></tr></thead><tbody>')
    for number, (path, _, size, _) in enumerate(files, 1):
        chunks.append(f'<tr><td>{number}</td><td>{html.escape(path)}</td><td>{size:,}</td></tr>')
    chunks.append('</tbody></table></section>')
    for number, (path, content, size, digest) in enumerate(files, 1):
        lines = content.splitlines()
        numbered = "\n".join(f"{i:05d} | {line}" for i, line in enumerate(lines, 1))
        chunks.append(f'<section class="file"><h2>{number:03d}. {html.escape(path)}</h2><div class="filemeta">{len(lines):,} lines &nbsp;|&nbsp; {size:,} bytes &nbsp;|&nbsp; SHA-256: {digest}</div><pre>{html.escape(numbered)}</pre></section>')
    chunks.append('</body></html>')
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("".join(chunks), encoding="utf-8")
    print(f"HTML: {OUT}")
    print(f"Files: {len(files)}, lines: {line_count}, bytes: {OUT.stat().st_size}")


if __name__ == "__main__":
    main()
