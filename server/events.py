from database import get_connection

def save_race_result(room_id: str, player_name: str, position: int, finish_time: float):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO race_results (room_id, player_name, position, finish_time) VALUES (?, ?, ?, ?)",
        (room_id, player_name, position, finish_time),
    )
    conn.commit()
    conn.close()
