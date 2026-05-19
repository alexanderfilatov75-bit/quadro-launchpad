#!/usr/bin/env python3
"""Спрашивает у OpenAI 3 креативных названия для проекта Quadro VC.

Ключ читается из .env (переменная OPENAI_API_KEY) и НЕ выводится в консоль.
Зависимостей нет — только стандартная библиотека Python 3.
"""

import json
import os
import sys
import urllib.error
import urllib.request

ENV_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")
PLACEHOLDER = "sk-REPLACE_WITH_YOUR_REAL_KEY"

PROJECT_DESCRIPTION = (
    "Quadro VC — корпоративный сайт-визитка AI-first венчурного фонда "
    "с разделами Home/About/Portfolio/Team/Contact и поддержкой 10 языков."
)


def load_env(path: str) -> dict:
    """Минимальный парсер .env (KEY=VALUE), без внешних зависимостей."""
    data = {}
    if not os.path.exists(path):
        return data
    with open(path, "r", encoding="utf-8") as fh:
        for raw in fh:
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, _, value = line.partition("=")
            data[key.strip()] = value.strip().strip('"').strip("'")
    return data


def get_api_key() -> str:
    env = load_env(ENV_PATH)
    key = os.environ.get("OPENAI_API_KEY") or env.get("OPENAI_API_KEY", "")
    if not key or key == PLACEHOLDER:
        print(
            "Ошибка: не задан реальный OPENAI_API_KEY.\n"
            f"Откройте {ENV_PATH} и замените плейсхолдер на свой ключ (sk-...).\n"
            "Ключ не должен попадать в git и в переписку.",
            file=sys.stderr,
        )
        sys.exit(1)
    return key


def ask_openai(api_key: str) -> str:
    prompt = (
        "Придумай 3 креативных названия для моего проекта: "
        + PROJECT_DESCRIPTION
    )
    payload = json.dumps(
        {
            "model": "gpt-4o-mini",
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.9,
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=payload,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = json.loads(resp.read().decode("utf-8"))
        return body["choices"][0]["message"]["content"].strip()
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")
        print(f"Ошибка OpenAI API (HTTP {exc.code}): {detail}", file=sys.stderr)
        sys.exit(1)
    except urllib.error.URLError as exc:
        print(f"Сетевая ошибка: {exc.reason}", file=sys.stderr)
        sys.exit(1)


def main() -> None:
    api_key = get_api_key()
    print("Запрос к OpenAI...\n")
    answer = ask_openai(api_key)
    print("=== Предложенные названия ===\n")
    print(answer)


if __name__ == "__main__":
    main()
