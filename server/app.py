from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from init_db import init_database
from room_manager import RoomManager
from leaderboard import get_top_players
from auth import register_or_get_player
from utils import generate_room_id, is_valid_room_id

init_database()
app = FastAPI(title="Turbo Street 2D API")
manager = RoomManager()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/room/new")
def create_room():
    return {"room_id": generate_room_id()}

@app.get("/api/leaderboard")
def leaderboard():
    return {"ranking": get_top_players()}

@app.websocket("/ws/{room_id}/{player_name}")
async def websocket_endpoint(ws: WebSocket, room_id: str, player_name: str):
    if not is_valid_room_id(room_id):
        await ws.close(code=1008)
        return
    register_or_get_player(player_name)
    await manager.connect(room_id, ws)
    try:
        while True:
            data = await ws.receive_json()
            await manager.broadcast(room_id, {"player": player_name, "data": data})
    except WebSocketDisconnect:
        manager.disconnect(room_id, ws)
