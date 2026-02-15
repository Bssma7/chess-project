import 'dotenv/config';
import http from 'http';
import { connectDB } from './config/db.js';
import app from './app.js';
import { initSocket } from './socket/index.js';
import { startGameCleanup } from './services/gameCleanup.js';

const PORT = process.env.PORT || 5000;

await connectDB();

const server = http.createServer(app);
const io = initSocket(server);
app.set('io', io);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  startGameCleanup();
});
