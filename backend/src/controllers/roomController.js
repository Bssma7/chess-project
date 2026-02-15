import Room from '../models/Room.js';
import Game from '../models/Game.js';
import User from '../models/User.js';

export const createRoom = async (req, res) => {
  try {
    const { betAmount = 0, visibility = 'public', gameType = 'standard' } = req.body;

    const validBets = [0, 5, 25, 250, 5000, 50000, 500000, 5000000];
    if (!validBets.includes(betAmount)) {
      return res.status(400).json({ success: false, message: 'Invalid bet amount' });
    }

    const user = await User.findById(req.user._id);
    if (betAmount > 0 && user.gems < betAmount) {
      return res.status(400).json({ success: false, message: 'Insufficient gems' });
    }

    let code;
    let existing;
    do {
      code = Room.generateCode();
      existing = await Room.findOne({ code });
    } while (existing);

    const room = await Room.create({
      code,
      createdBy: req.user._id,
      participants: [req.user._id],
      betAmount,
      visibility,
      gameType,
    });

    const game = await Game.create({
      roomId: room._id,
      whiteId: req.user._id,
      status: 'waiting',
      betAmount,
    });

    if (betAmount > 0) {
      user.gems -= betAmount;
      await user.save();
    }

    const populated = await Room.findById(room._id)
      .populate('createdBy', 'name email')
      .populate('participants', 'name email');
    const gamePop = await Game.findById(game._id)
      .populate('whiteId', 'name email')
      .populate('blackId', 'name email');

    res.status(201).json({
      success: true,
      room: populated,
      game: gamePop,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const listRooms = async (req, res) => {
  try {
    const { gameType, betAmount } = req.query;
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
    const filter = {
      status: 'waiting',
      visibility: 'public',
      createdAt: { $gte: thirtyMinutesAgo },
    };
    if (gameType) filter.gameType = gameType;
    if (betAmount !== undefined) filter.betAmount = parseInt(betAmount);

    const rooms = await Room.find(filter)
      .populate('createdBy', 'name email level')
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    res.json({ success: true, rooms });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

async function getGameForRoom(roomId) {
  return Game.findOne({ roomId })
    .populate('whiteId', 'name email')
    .populate('blackId', 'name email')
    .lean();
}

export const joinRoom = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ success: false, message: 'Room code required' });

    const room = await Room.findOne({ code: code.toUpperCase().trim() });
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });

    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
    if (room.status === 'finished' || room.createdAt < thirtyMinutesAgo) {
      return res.status(400).json({ success: false, message: 'This room has expired' });
    }

    if (room.activeViewers && room.activeViewers.some((p) => p.toString() === req.user._id.toString())) {
      return res.json({ success: true, room, game: await getGameForRoom(room._id) });
    }

    if (!room.activeViewers) room.activeViewers = [];
    room.activeViewers.push(req.user._id);
    await room.save();

    const game = await Game.findOne({ roomId: room._id });
    if (game) {
      if (!game.viewers) game.viewers = [];
      if (!game.viewers.some((v) => v.toString() === req.user._id.toString())) {
        game.viewers.push(req.user._id);
        await game.save();
      }
      const io = req.app.get('io');
      if (io) io.to(`game:${game._id}`).emit('viewer_joined', { userId: req.user._id });
    }

    const populated = await Room.findById(room._id)
      .populate('createdBy', 'name email')
      .populate('participants', 'name email');
    const gamePop = await getGameForRoom(room._id);

    res.json({ success: true, room: populated, game: gamePop });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('participants', 'name email');
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });
    const game = await getGameForRoom(room._id);
    res.json({ success: true, room, game });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
