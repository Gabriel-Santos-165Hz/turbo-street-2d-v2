import random
import re
import string

def generate_room_id() -> str:
    letters = ''.join(random.choices(string.ascii_uppercase, k=3))
    digits = ''.join(random.choices(string.digits, k=8))
    return f"{letters}{digits}"

def is_valid_room_id(room_id: str) -> bool:
    return bool(re.fullmatch(r"[A-Z]{3}\d{8}", (room_id or "").upper()))
