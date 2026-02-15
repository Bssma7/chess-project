import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import Game from '../models/Game.js';
import ChatMessage from '../models/ChatMessage.js';

export function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.query?.token;
    if (!token) return next(new Error('Auth required'));
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch (err) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    socket.on('join_game', async (gameId) => {
      socket.join(`game:${gameId}`);
      try {
        const game = await Game.findById(gameId)
          .populate('whiteId', 'name email level')
          .populate('blackId', 'name email level')
          .populate('winnerId', 'name email')
          .lean();
        if (game) socket.emit('game_state', game);
      } catch (err) {
        console.error('Error fetching game state:', err);
      }
    });

    socket.on('leave_game', (gameId) => {
      socket.leave(`game:${gameId}`);
    });

    socket.on('make_move', async (payload) => {
      const { gameId, from, to, promotion } = payload;
      if (!gameId) return;
      try {
        const game = await Game.findById(gameId)
          .populate('whiteId', 'name email level')
          .populate('blackId', 'name email level')
          .populate('winnerId', 'name email')
          .lean();
        if (game) io.to(`game:${gameId}`).emit('game_update', game);
      } catch (err) {
        console.error('Error broadcasting move:', err);
      }
    });

    socket.on('game_move', async (payload) => {
      const { gameId, from, to, promotion, fen, san } = payload;
      if (!gameId) return;
      socket.to(`game:${gameId}`).emit('game_move', {
        from,
        to,
        promotion,
        fen,
        san,
        userId: socket.userId,
      });
    });

    socket.on('game_over', (payload) => {
      const { gameId, winnerId, status } = payload;
      if (!gameId) return;
      io.to(`game:${gameId}`).emit('game_ended', { winnerId, status });
    });

    socket.on('player_joined', async (payload) => {
      const { gameId } = payload;
      if (!gameId) return;
      try {
        const game = await Game.findById(gameId)
          .populate('whiteId', 'name email level')
          .populate('blackId', 'name email level')
          .lean();
        if (game) io.to(`game:${gameId}`).emit('player_joined', { game });
      } catch (err) {
        console.error('Error broadcasting player joined:', err);
      }
    });

    socket.on('chat_message', async (payload) => {
      const { gameId, body } = payload;
      if (!gameId || !body?.trim()) return;
      try {
        const game = await Game.findById(gameId).lean();
        if (!game) return;

        const userId = socket.userId?.toString?.() || String(socket.userId);
        const isWhite = game.whiteId && String(game.whiteId) === userId;
        const isBlack = game.blackId && String(game.blackId) === userId;
        const isSeatedWhite = isWhite && game.whiteSeated;
        const isSeatedBlack = isBlack && game.blackSeated;
        if (!isSeatedWhite && !isSeatedBlack) {
          socket.emit('chat_error', { message: 'Only players in the game can send messages' });
          return;
        }

        const msg = await ChatMessage.create({
          gameId,
          userId: socket.userId,
          body: body.trim().slice(0, 500),
        });
        const populated = await ChatMessage.findById(msg._id)
          .populate('userId', 'name email')
          .lean();
        io.to(`game:${gameId}`).emit('chat_message', populated);
      } catch (err) {
        socket.emit('chat_error', { message: err.message });
      }
    });
  });

  return io;
}
