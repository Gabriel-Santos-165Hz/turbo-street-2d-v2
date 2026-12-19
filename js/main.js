function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function startBotRace() {
  GameState.mode = 'bot';
  GameState.playerName = document.getElementById('player-name').value || 'Piloto';
  GameState.cars = {
    player: new Car('player', GameState.playerName, '#facc15', false, -20),
    bot1: new Car('bot1', 'BOT Cyber', '#06b6d4', true, 15),
    bot2: new Car('bot2', 'BOT Neon', '#ef4444', true, 38)
  };
  GameState.startTime = Date.now();
  showScreen('game-screen');
  Renderer.resize();
  SoundFX.beep(660, 0.15);
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (document.getElementById('game-screen').classList.contains('active')) {
    const localCar = GameState.cars.player;
    Object.values(GameState.cars).forEach((car) => car.update(dt, Input, car === localCar));
    Renderer.draw(GameState.cars);

    if (localCar) {
      document.getElementById('hud-speed').textContent = Math.round(Math.abs(localCar.speed));
      document.getElementById('hud-nitro').style.width = `${localCar.nitro}%`;
      document.getElementById('hud-lap').textContent = `${Math.min(localCar.lap, CONFIG.TOTAL_LAPS)}/${CONFIG.TOTAL_LAPS}`;
      const sec = Math.floor((Date.now() - GameState.startTime) / 1000);
      document.getElementById('hud-time').textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }
  }
  requestAnimationFrame(loop);
}

window.addEventListener('DOMContentLoaded', () => {
  Input.bind();
  Renderer.init();

  document.getElementById('btn-bot').onclick = startBotRace;
  document.getElementById('btn-create-room').onclick = () => {
    const id = RoomID.generate();
    GameState.roomId = id;
    document.getElementById('lobby-room-id').textContent = id;
    showScreen('lobby-screen');
    Network.connect(id, document.getElementById('player-name').value || 'Piloto', () => {});
  };
  document.getElementById('btn-join-room').onclick = () => {
    const id = document.getElementById('room-id-input').value.trim().toUpperCase();
    if (!RoomID.isValid(id)) {
      document.getElementById('status-msg').textContent = 'ID inválido! Use 3 letras + 8 números (ex: ABC12345678).';
      return;
    }
    GameState.roomId = id;
    document.getElementById('lobby-room-id').textContent = id;
    showScreen('lobby-screen');
    Network.connect(id, document.getElementById('player-name').value || 'Piloto', () => {});
  };
  document.getElementById('btn-copy-id').onclick = () => {
    navigator.clipboard?.writeText(GameState.roomId || '');
  };
  document.getElementById('btn-start-race').onclick = startBotRace;
  document.getElementById('btn-leave-room').onclick = () => showScreen('menu-screen');
  document.getElementById('btn-back-menu').onclick = () => showScreen('menu-screen');

  requestAnimationFrame(loop);
});
