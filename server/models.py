from dataclasses import dataclass

@dataclass
class PlayerState:
    name: str
    angle: float = -1.57
    speed: float = 0.0
    lap: int = 1
    nitro: float = 100.0
