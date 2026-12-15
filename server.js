const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CLIENT_ORIGIN || '*' } });
const PORT = process.env.PORT || 3000;
const players = new Map();
const harvested = new Set();
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true, players: players.size }));
io.on('connection', socket => {
  socket.on('join', payload => {
    const name = String(payload?.name || 'Survivor').trim().slice(0, 18) || 'Survivor';
    const color = ['#d57b59','#5c9b8a','#d2aa57','#8097cf','#b678a8'][players.size % 5];
    const player = { id: socket.id, name, color, x: (Math.random() - .5) * 8, z: (Math.random() - .5) * 8, yaw: 0 };
    players.set(socket.id, player);
    socket.emit('welcome', { id: socket.id, players: [...players.values()], harvested: [...harvested] });
    socket.broadcast.emit('player:joined', player);
  });
  socket.on('player:move', state => {
    const p = players.get(socket.id); if (!p || !state) return;
    p.x = Math.max(-480, Math.min(480, Number(state.x) || 0));
    p.z = Math.max(-480, Math.min(480, Number(state.z) || 0));
    p.yaw = Number(state.yaw) || 0;
    socket.broadcast.volatile.emit('player:moved', p);
  });
  socket.on('world:harvest', ({ id }) => {
    if (typeof id !== 'string' || id.length > 50 || harvested.has(id)) return;
    harvested.add(id);
    io.emit('world:harvested', id);
  });
  socket.on('disconnect', () => { players.delete(socket.id); io.emit('player:left', socket.id); });
});
server.listen(PORT, '0.0.0.0', () => console.log(`Outersec server listening on ${PORT}`));
