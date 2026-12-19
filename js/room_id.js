const RoomID = {
  generate() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let id = '';
    for (let i = 0; i < 3; i++) id += letters[Math.floor(Math.random() * letters.length)];
    for (let i = 0; i < 8; i++) id += Math.floor(Math.random() * 10);
    return id;
  },
  isValid(id) {
    return /^[A-Z]{3}\d{8}$/.test((id || '').trim().toUpperCase());
  }
};
