from database import get_connection

def get_top_players(limit: int = 10):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT name, wins, races, best_time FROM players ORDER BY wins DESC LIMIT ?", (limit,))
    rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    return rows
