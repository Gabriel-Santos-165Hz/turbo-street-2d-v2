from database import get_connection

def register_or_get_player(name: str):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("INSERT OR IGNORE INTO players (name) VALUES (?)", (name,))
    conn.commit()
    cur.execute("SELECT * FROM players WHERE name = ?", (name,))
    row = dict(cur.fetchone())
    conn.close()
    return row
