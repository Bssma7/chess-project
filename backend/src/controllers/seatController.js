import Game from '../models/Game.js';
import User from '../models/User.js';

export const sitInGame = async (req, res) => {
  try {
    const { gameId } = req.params;
    const game = await Game.findById(gameId);

    if (!game) return res.status(404).json({ success: false, message: 'Game not found' });

    const userId = req.user._id.toString();
    const isWhite = game.whiteId.toString() === userId;
    const isBlack = game.blackId && game.blackId.toString() === userId;

    if (!isWhite && !isBlack) {
      if (!game.blackId || !game.blackSeated) {
        if (game.betAmount > 0) {
          const user = await User.findById(userId);
          if (user.gems < game.betAmount) {
            return res.status(400).json({ success: false, message: 'Insufficient gems' });
          }
          user.gems -= game.betAmount;
          await user.save();
        }

        game.blackId = req.user._id;
        game.blackSeated = true;
        game.blackLastSeen = Date.now();
        if (game.whiteSeated) game.status = 'active';
      } else {
        return res.status(400).json({ success: false, message: 'Both seats are occupied' });
      }
    } else if (isWhite) {
      game.whiteSeated = true;
      game.whiteLastSeen = Date.now();
      if (game.blackSeated && game.status === 'waiting') game.status = 'active';
    } else if (isBlack) {
      game.blackSeated = true;
      game.blackLastSeen = Date.now();
      if (game.whiteSeated && game.status === 'waiting') game.status = 'active';
    }

    await game.save();

    const populated = await Game.findById(gameId)
      .populate('whiteId', 'name email level gems')
      .populate('blackId', 'name email level gems')
      .populate('viewers', 'name level');

    const io = req.app.get('io');
    if (io) io.to(`game:${gameId}`).emit('player_seated', { userId, game: populated });

    res.json({ success: true, game: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const leaveGameSeat = async (req, res) => {
  try {
    const { gameId } = req.params;
    const game = await Game.findById(gameId);

    if (!game) return res.status(404).json({ success: false, message: 'Game not found' });

    const userId = req.user._id.toString();
    const isWhite = game.whiteId && game.whiteId.toString() === userId;
    const isBlack = game.blackId && game.blackId.toString() === userId;

    if (!isWhite && !isBlack) {
      return res.status(400).json({ success: false, message: 'You are not seated in this game' });
    }

    if (isWhite) {
      game.whiteSeated = false;
      game.whiteLastSeen = Date.now();
    } else if (isBlack) {
      game.blackSeated = false;
      game.blackLastSeen = Date.now();
    }

    if (!game.whiteSeated && !game.blackSeated && game.status === 'active') {
      game.status = 'paused';
    }

    if (!game.viewers.some((v) => v.toString() === userId)) {
      game.viewers.push(req.user._id);
    }

    await game.save();

    const populated = await Game.findById(gameId)
      .populate('whiteId', 'name email level gems')
      .populate('blackId', 'name email level gems')
      .populate('viewers', 'name level');

    const io = req.app.get('io');
    if (io) io.to(`game:${gameId}`).emit('player_left_seat', { userId, game: populated });

    res.json({ success: true, game: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateLastSeen = async (req, res) => {
  try {
    const { gameId } = req.params;
    const game = await Game.findById(gameId);

    if (!game) return res.status(404).json({ success: false, message: 'Game not found' });

    const userId = req.user._id.toString();
    const isWhite = game.whiteId && game.whiteId.toString() === userId;
    const isBlack = game.blackId && game.blackId.toString() === userId;

    if (isWhite) game.whiteLastSeen = Date.now();
    else if (isBlack) game.blackLastSeen = Date.now();

    if (game.status === 'paused' && game.whiteSeated && game.blackSeated) {
      game.status = 'active';
    }

    await game.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
