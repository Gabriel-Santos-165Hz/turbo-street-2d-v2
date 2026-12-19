const Track = {
  cx: 0, cy: 0, rx: 460, ry: 260,
  draw(ctx, w, h) {
    this.cx = w / 2;
    this.cy = h / 2;
    this.rx = Math.min(w * 0.40, 480);
    this.ry = Math.min(h * 0.34, 270);

    // Pista externa neon
    ctx.save();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = CONFIG.TRACK_WIDTH;
    ctx.beginPath();
    ctx.ellipse(this.cx, this.cy, this.rx, this.ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Bordas neon
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(this.cx, this.cy, this.rx + CONFIG.TRACK_WIDTH / 2, this.ry + CONFIG.TRACK_WIDTH / 2, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#facc15';
    ctx.beginPath();
    ctx.ellipse(this.cx, this.cy, this.rx - CONFIG.TRACK_WIDTH / 2, this.ry - CONFIG.TRACK_WIDTH / 2, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Linha de chegada
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(this.cx, this.cy - this.ry - CONFIG.TRACK_WIDTH / 2);
    ctx.lineTo(this.cx, this.cy - this.ry + CONFIG.TRACK_WIDTH / 2);
    ctx.stroke();
    ctx.restore();
  }
};
