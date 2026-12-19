const Network = {
  ws: null,
  connect(roomId, playerName, onMessage) {
    try {
      this.ws = new WebSocket(`${CONFIG.WS_URL}/${roomId}/${encodeURIComponent(playerName)}`);
      this.ws.onmessage = (e) => onMessage(JSON.parse(e.data));
      this.ws.onerror = () => console.warn('Servidor offline: use o modo Contra Bot.');
    } catch (err) {
      console.warn('Falha ao conectar WebSocket:', err);
    }
  },
  send(data) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }
};
