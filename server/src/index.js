require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const { connectDb } = require('./config/db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const healthRoutes = require('./routes/health');
const workoutRoutes = require('./routes/workouts');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_, res) => res.send('ok'));
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/workouts', workoutRoutes);

// WebSocket broadcasts are optional; web app can listen for updates from phone syncs.
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
io.on('connection', (socket) => {
  socket.on('join', (userId) => socket.join(userId));
});

const start = async () => {
  await connectDb();
  const port = process.env.PORT || 4000;
  server.listen(port, () => console.log(`API listening on ${port}`));
};

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
