#!/usr/bin/env python3
"""Найти chat_id, куда бот должен слать уведомления.

Как работает:
  1. Читает TELEGRAM_BOT_TOKEN из .env.
  2. Вызывает Telegram Bot API getUpdates.
  3. Печатает найденные chat_id + имя пользователя.

Перед запуском: напишите СВОЕМУ боту любое сообщение из личного
Telegram (иначе updates будут пустые — бот про вас не знает).
"""

import json
import urllib.error
import urllib.request

from _env import require


def main() -> None:
    token = require("TELEGRAM_BOT_TOKEN")
    url = f"https://api.telegram.org/bot{token}/getUpdates"
    try:
        with urllib.request.urlopen(url, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        print(f"Telegram API HTTP {exc.code}: {exc.read().decode('utf-8', 'replace')}")
        return

    if not data.get("ok"):
        print(f"Telegram API вернул ошибку: {data}")
        return

    updates = data.get("result", [])
    if not updates:
        print(
            "Апдейтов нет. Напишите СВОЕМУ боту любое сообщение из личного\n"
            "Telegram (хотя бы /start) и запустите скрипт снова."
        )
        return

    seen = {}
    for upd in updates:
        msg = upd.get("message") or upd.get("edited_message") or {}
        chat = msg.get("chat") or {}
        cid = chat.get("id")
        if cid is None or cid in seen:
            continue
        seen[cid] = {
            "type": chat.get("type"),
            "title": chat.get("title"),
            "username": chat.get("username"),
            "first_name": chat.get("first_name"),
            "last_name": chat.get("last_name"),
        }

    print("Найденные чаты:\n")
    for cid, meta in seen.items():
        label = (
            meta["title"]
            or " ".join(filter(None, [meta["first_name"], meta["last_name"]]))
            or meta["username"]
            or "?"
        )
        print(f"  chat_id = {cid}   ({meta['type']}, {label})")
    print(
        "\nСкопируйте нужный chat_id в .env → TELEGRAM_CHAT_ID и запустите:\n"
        "  python3 scripts/notify.py \"Бот на связи ✅\""
    )


if __name__ == "__main__":
    main()
