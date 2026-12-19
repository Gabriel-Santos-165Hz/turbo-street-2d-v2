const Input = {
  left: false, right: false, gas: false, brake: false, nitro: false,
  bind() {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') this.right = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') this.gas = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') this.brake = true;
      if (e.code === 'Space') this.nitro = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') this.right = false;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') this.gas = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') this.brake = false;
      if (e.code === 'Space') this.nitro = false;
    });
    const bindTouch = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      const start = (e) => { e.preventDefault(); this[key] = true; };
      const end = (e) => { e.preventDefault(); this[key] = false; };
      el.addEventListener('touchstart', start, { passive: false });
      el.addEventListener('touchend', end, { passive: false });
      el.addEventListener('mousedown', start);
      el.addEventListener('mouseup', end);
      el.addEventListener('mouseleave', end);
    };
    bindTouch('btn-left', 'left');
    bindTouch('btn-right', 'right');
    bindTouch('btn-gas', 'gas');
    bindTouch('btn-brake', 'brake');
    bindTouch('btn-nitro', 'nitro');
  }
};
