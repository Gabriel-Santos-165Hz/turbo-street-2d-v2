class Car {
  constructor(id, name, color, isBot = false, laneOffset = 0) {
    this.id = id;
    this.name = name;
    this.color = color;
    this.isBot = isBot;
    this.angle = -Math.PI / 2;
    this.speed = 0;
    this.nitro = 100;
    this.lap = 1;
    this.laneOffset = laneOffset;
    this.lastAngle = -Math.PI / 2;
  }

  update(dt, input, isLocal) {
    if (this.isBot) {
      const targetSpeed = 240 + this.laneOffset * 1.5;
      this.speed += (targetSpeed - this.speed) * dt * 2;
      this.angle += (this.speed / 300) * dt;
    } else if (isLocal) {
      const maxSpd = input.nitro && this.nitro > 0 ? CONFIG.NITRO_SPEED : CONFIG.MAX_SPEED;
      if (input.gas) this.speed += CONFIG.ACCEL * dt;
      else if (input.brake) this.speed -= CONFIG.BRAKE * dt;
      else this.speed *= 0.98;

      if (input.nitro && this.nitro > 0 && input.gas) this.nitro = Math.max(0, this.nitro - 35 * dt);
      else this.nitro = Math.min(100, this.nitro + 10 * dt);

      this.speed = Math.max(-80, Math.min(maxSpd, this.speed));
      if (input.left) this.angle -= CONFIG.TURN_SPEED * dt;
      if (input.right) this.angle += CONFIG.TURN_SPEED * dt;
    }

    const r = this.angle;
    if (this.lastAngle < -Math.PI / 2 && r >= -Math.PI / 2) this.lap += 1;
    this.lastAngle = r;
  }

  getPos(track) {
    const x = track.cx + Math.cos(this.angle) * (track.rx + this.laneOffset);
    const y = track.cy + Math.sin(this.angle) * (track.ry + this.laneOffset);
    return { x, y };
  }
}
