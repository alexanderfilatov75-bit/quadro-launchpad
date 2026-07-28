#!/usr/bin/env python3
"""Отправить уведомление в Telegram-бот.

Использование:
  python3 scripts/notify.py "Текст сообщения"

Или из другого Python-кода:
  from scripts.notify import send
  send("Сборка упала на шаге X")

Или в качестве try/except-хука:
  python3 -c "from scripts.notify import send; \
      import subprocess as s; \
      r = s.run(['npm','run','build']); \
      r.returncode and send(f'Сборка упала (exit {r.returncode})')"
"""

import json
import sys
import urllib.error
import urllib.request

from _env import require

API_TIMEOUT = 15


def send(text: str) -> None:
    """Отправить сообщение. Токен и chat_id читаются из .env."""
    token = require("TELEGRAM_BOT_TOKEN")
    chat_id = require("TELEGRAM_CHAT_ID")

    url = f"https://api.telegram.org/bot{token}/sendMessage"
    payload = json.dumps(
        {
            "chat_id": chat_id,
            "text": text,
            "parse_mode": "HTML",
            "disable_web_page_preview": True,
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=API_TIMEOUT) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")
        print(f"Telegram API HTTP {exc.code}: {detail}", file=sys.stderr)
        sys.exit(1)
    except urllib.error.URLError as exc:
        print(f"Сетевая ошибка: {exc.reason}", file=sys.stderr)
        sys.exit(1)

    if not body.get("ok"):
        print(f"Telegram API ошибка: {body}", file=sys.stderr)
        sys.exit(1)
    print("Отправлено.")


def main() -> None:
    if len(sys.argv) < 2:
        print(
            'Использование: python3 scripts/notify.py "Текст сообщения"',
            file=sys.stderr,
        )
        sys.exit(2)
    send(" ".join(sys.argv[1:]))


if __name__ == "__main__":
    main()
