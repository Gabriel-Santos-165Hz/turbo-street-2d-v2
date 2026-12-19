const Renderer = {
  canvas: null,
  ctx: null,
  init() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  },
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  },
  draw(cars) {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    Track.draw(ctx, canvas.width, canvas.height);

    Object.values(cars).forEach((car) => {
      const pos = car.getPos(Track);
      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate(car.angle + Math.PI / 2);
      ctx.fillStyle = car.color;
      ctx.fillRect(-12, -22, 24, 44);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-9, -10, 18, 16);
      ctx.restore();

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(car.name, pos.x, pos.y - 30);
    });
  }
};
