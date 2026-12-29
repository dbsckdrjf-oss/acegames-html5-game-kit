#!/usr/bin/env python3
"""Submit a game to ACE GAMES: a folder with index.html, or one .html file. Python 3.9+, no packages needed.

    python3 submit.py ../template --title "구구단 별잡기" \
        --description "초등학생을 위한 구구단 학습 게임입니다." --nickname 내닉네임

The token is read from ACE_SUBMIT_TOKEN, or from acegames-token.txt in the current
folder. If there is none, a new one is issued and saved to that file. Keep the file:
your nickname belongs to the first token that uses it.
"""
import argparse
import io
import json
import os
import sys
import time
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

AGES = ["전체 이용가", "유아 (4-6세)", "초등 저학년 (7-9세)", "초등 고학년 (10-12세)", "청소년 (13세+)"]
TOKEN_FILE = Path("acegames-token.txt")


def call(url, body=None, headers=None, tries=5):
    """GET, or POST with a JSON body or with the bytes of a file. When the site is busy, it waits as long as the site says."""
    req = urllib.request.Request(
        url,
        data=body if body is None or isinstance(body, bytes) else json.dumps(body).encode("utf-8"),
        headers={"Content-Type": "application/json", **(headers or {})},
    )
    try:
        with urllib.request.urlopen(req, timeout=700) as res:
            return json.load(res)
    except urllib.error.HTTPError as err:
        text = err.read().decode("utf-8", "replace")
        wait = err.headers.get("Retry-After", "")
        if err.code in (429, 503) and tries > 1 and wait.isdigit() and int(wait) <= 120:  # a longer wait is a limit per hour or day
            print(f"The site is busy. Trying again in {wait} seconds.")
            time.sleep(int(wait) + 1)
            return call(url, body, headers, tries - 1)
        sys.exit(f"HTTP {err.code}: {text}" + (f"\nTry again in {wait} seconds." if wait else ""))
    except OSError as err:
        sys.exit(f"Connection failed: {getattr(err, 'reason', err)}")


def make_zip(game):
    """One .html file is sent as it is, a folder as a ZIP."""
    if game.is_file() and game.suffix.lower() in {".html", ".htm"}:
        return game.read_bytes()
    folder = game
    if not (folder / "index.html").is_file():
        sys.exit(f"index.html not found in {folder}")
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        for path in sorted(folder.rglob("*")):
            rel = path.relative_to(folder)
            if path.is_file() and not any(part.startswith(".") for part in rel.parts):
                zf.write(path, rel.as_posix())
    return buf.getvalue()


def get_token(base):
    token = os.environ.get("ACE_SUBMIT_TOKEN", "").strip()
    if token:
        return token
    if TOKEN_FILE.is_file():
        return TOKEN_FILE.read_text(encoding="utf-8").strip()
    token = call(f"{base}/api/submit/token", {"label": "submit.py"})["token"]
    TOKEN_FILE.write_text(token + "\n", encoding="utf-8")
    TOKEN_FILE.chmod(0o600)
    print(f"New token saved to {TOKEN_FILE}. Keep it private.")
    return token


def confirm(question):
    if input(f"{question} [y/N] ").strip().lower() not in {"y", "yes"}:
        sys.exit("Stopped. Nothing was sent.")


def main():
    ap = argparse.ArgumentParser(description="Submit a static HTML5 game to ACE GAMES")
    ap.add_argument("game", type=Path, help="a folder with index.html, or one .html file")
    ap.add_argument("--title", required=True)
    ap.add_argument("--description", required=True)
    ap.add_argument("--nickname", required=True)
    ap.add_argument("--age", default=AGES[2], choices=AGES)
    ap.add_argument(
        "--license",
        default="OWN",
        choices=["OWN", "CC-BY-4.0", "MIT", "CC0"],
        help="what everyone else may do. OWN (default): nobody else may copy or change the game without permission. "
        "The others let anyone copy, change and even sell it, and cannot be taken back",
    )
    ap.add_argument("--base", default="https://www.acegames.kr")
    args = ap.parse_args()

    data = make_zip(args.game)
    if len(data) > 100 * 1024 * 1024:
        sys.exit("The game is larger than 100 MB.")
    print(f"{args.title} / {args.nickname} / {args.age} / {args.license} / {len(data) / 1024:.1f} KB")
    # These are statements by a person, so an agent must not answer them on its own. The words are those of the submission form.
    rules = call(f"{args.base}/api/submit/spec")["requirements"]
    print(f"\n이용약관 Terms: {rules['terms_page']}\n개인정보처리방침 Privacy: {rules['privacy_page']}")
    for text in rules["consents"].values():
        print(f"\n{text['ko']}\n{text['en']}")
        confirm("맞습니까? 동의합니까? Is this true, and do you agree?")

    key = {"X-Submit-Token": get_token(args.base)}
    print("Sending the file. 100 MB can take some minutes.")
    file_id = call(f"{args.base}/api/submit/file", data, {**key, "Content-Type": "application/zip"})["file_id"]
    result = call(
        f"{args.base}/api/submit",
        {
            "title": args.title,
            "description": args.description,
            "target_age": args.age,
            "author_nickname": args.nickname,
            "license_type": args.license,
            **dict.fromkeys(rules["consents"], True),
            "file_id": file_id,
        },
        key,
    )
    print(f"ID: {result['id']} (꼭 저장해 두세요. Keep it: the result can only be found with it.)\nStatus: {result['status']}")
    print(result["auto_gate_report"]["summary_ko"])
    for issue in result["auto_gate_report"]["issues"]:
        print(f"- [{issue['code']}] {issue['message_ko']} {issue.get('file') or ''} {issue.get('line') or ''}".rstrip())
    print(f"Check later: {args.base}/api/submit/{result['id']}")


if __name__ == "__main__":
    main()
