"""Fail when an installed package is not pinned in the lock file at exactly that version.

`pip install -c requirements-lock.txt` only constrains packages the lock lists; anything else (a new
dependency of a new release) would be installed at whatever version is newest that day. Run after the
install in CI so that can't happen silently:  python ../scripts/check_lock.py requirements-lock.txt
"""

import importlib.metadata
import re
import sys

ALWAYS_THERE = {"pip", "setuptools", "wheel"}  # come with the Python image, not from the lock


def norm(name: str) -> str:
    return re.sub(r"[-_.]+", "-", name).lower()


def main(lock_path: str) -> int:
    lock = {}
    with open(lock_path, encoding="utf-8") as f:
        for line in f:
            line = line.split("#", 1)[0].strip()
            if "==" in line:
                name, version = line.split("==", 1)
                lock[norm(name)] = version.strip()
    problems = []
    for dist in importlib.metadata.distributions():
        name = dist.metadata["Name"]
        if norm(name) in ALWAYS_THERE:
            continue
        pinned = lock.get(norm(name))
        if pinned is None:
            problems.append(f"{name}=={dist.version} is installed but not in {lock_path}")
        elif pinned != dist.version:
            problems.append(f"{name}=={dist.version} is installed, {lock_path} pins {pinned}")
    if problems:
        print("Lock check failed; run .\\scripts\\test-ci.ps1 -Lock and review the result:", *problems, sep="\n  ")
        return 1
    print(f"Lock check: all installed packages are pinned in {lock_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "requirements-lock.txt"))
