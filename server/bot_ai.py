def update_bot(state: dict, dt: float = 0.016) -> dict:
    state["angle"] += 1.2 * dt
    state["speed"] = 250.0
    return state
