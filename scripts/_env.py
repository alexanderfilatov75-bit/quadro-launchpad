"""Общий helper: читает .env из корня проекта. Никаких внешних зависимостей."""

import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_PATH = os.path.join(ROOT, ".env")


def load_env(path: str = ENV_PATH) -> dict:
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


def require(name: str, *, placeholder_prefixes: tuple = ("REPLACE_",)) -> str:
    env = load_env()
    value = os.environ.get(name) or env.get(name, "")
    if not value or any(value.startswith(p) for p in placeholder_prefixes):
        print(
            f"Ошибка: переменная {name} не задана.\n"
            f"Откройте {ENV_PATH} и заполните её реальным значением.\n"
            f"Секреты не должны попадать в git или в переписку.",
            file=sys.stderr,
        )
        sys.exit(1)
    return value
