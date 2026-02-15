import Game from '../models/Game.js';
import Move from '../models/Move.js';
import User from '../models/User.js';
import Room from '../models/Room.js';
import { validateAndApplyMove } from '../services/chessService.js';
import { updateUserAfterGame, distributeGems } from '../services/progressionService.js';

export const getGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id)
      .populate('whiteId', 'name email')
      .populate('blackId', 'name email')
      .populate('roomId', 'code');
    if (!game) return res.status(404).json({ success: false, message: 'Game not found' });

    const moves = await Move.find({ gameId: game._id }).sort({ createdAt: 1 }).lean();
    res.json({
      success: true,
      game: {
        ...game.toObject(),
        moves,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const makeMove = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ success: false, message: 'Game not found' });
    if (game.status !== 'active') {
      return res.status(400).json({ success: false, message: 'Game is not active' });
    }

    const { from, to, promotion } = req.body;
    if (!from || !to) return res.status(400).json({ success: false, message: 'from and to required' });

    const turn = game.fen.split(' ')[1];
    const isWhiteTurn = turn === 'w';
    const playerId = isWhiteTurn ? game.whiteId : game.blackId;
    if (playerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not your turn' });
    }

    const result = validateAndApplyMove(game.fen, from, to, promotion || null);
    if (!result.valid) {
      return res.status(400).json({ success: false, message: result.error || 'Invalid move' });
    }

    await Move.create({
      gameId: game._id,
      from,
      to,
      promotion: promotion || null,
      san: result.san,
    });

    game.fen = result.fen;
    game.status = result.status;
    if (result.status === 'checkmate') game.winnerId = req.user._id;
    await game.save();

    if (result.status !== 'active' && !game.gemsDistributed) {
      await handleGameEnd(game);
    }

    const updated = await Game.findById(game._id)
      .populate('whiteId', 'name email')
      .populate('blackId', 'name email');
    const moves = await Move.find({ gameId: game._id }).sort({ createdAt: 1 }).lean();

    const io = req.app.get('io');
    if (io) {
      io.to(`game:${game._id}`).emit('game_move', {
        from,
        to,
        promotion: promotion || null,
        fen: result.fen,
        san: result.san,
        userId: req.user._id.toString(),
      });
      if (result.status !== 'active') {
        io.to(`game:${game._id}`).emit('game_ended', {
          winnerId: game.winnerId?.toString(),
          status: result.status,
          game: { ...updated.toObject(), moves },
        });
      }
    }

    res.json({
      success: true,
      game: { ...updated.toObject(), moves },
      move: { from, to, promotion, san: result.san },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const resign = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ success: false, message: 'Game not found' });
    if (game.status !== 'active' && game.status !== 'waiting') {
      return res.status(400).json({ success: false, message: 'Cannot resign this game' });
    }

    const userId = req.user._id.toString();
    const isWhite = game.whiteId && game.whiteId.toString() === userId;
    const isBlack = game.blackId && game.blackId.toString() === userId;

    if (!isWhite && !isBlack) {
      return res.status(400).json({ success: false, message: 'You are not a player in this game' });
    }

    game.status = 'resignation';
    game.winnerId = isWhite ? game.blackId : game.whiteId;
    await game.save();

    if (!game.gemsDistributed) await handleGameEnd(game);

    const updated = await Game.findById(game._id)
      .populate('whiteId', 'name email level')
      .populate('blackId', 'name email level')
      .populate('winnerId', 'name email')
      .populate('roomId', 'code')
      .lean();
    const moves = await Move.find({ gameId: game._id }).sort({ createdAt: 1 }).lean();
    const gamePayload = { ...updated, moves };

    const io = req.app.get('io');
    if (io) {
      io.to(`game:${game._id}`).emit('game_ended', {
        winnerId: game.winnerId?.toString(),
        status: 'resignation',
        game: gamePayload,
      });
    }

    res.json({ success: true, message: 'You have resigned', game: gamePayload });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

async function handleGameEnd(game) {
  if (game.gemsDistributed) return;

  const whiteUser = await User.findById(game.whiteId);
  const blackUser = game.blackId ? await User.findById(game.blackId) : null;

  if (!whiteUser) return;

  let whiteResult, blackResult;

  if (game.status === 'checkmate') {
    if (game.winnerId.toString() === whiteUser._id.toString()) {
      whiteResult = 'win';
      blackResult = 'loss';
    } else {
      whiteResult = 'loss';
      blackResult = 'win';
    }
  } else if (game.status === 'stalemate' || game.status === 'draw') {
    whiteResult = 'draw';
    blackResult = 'draw';
  } else if (game.status === 'resignation') {
    if (game.winnerId && game.winnerId.toString() === whiteUser._id.toString()) {
      whiteResult = 'win';
      blackResult = 'loss';
    } else {
      whiteResult = 'loss';
      blackResult = 'win';
    }
  }

  if (whiteResult) await updateUserAfterGame(whiteUser, whiteResult, game.betAmount);
  if (blackResult && blackUser) await updateUserAfterGame(blackUser, blackResult, game.betAmount);

  if (whiteResult === 'win' && blackUser) {
    await distributeGems(whiteUser, blackUser, game.betAmount, 'win');
  } else if (blackResult === 'win' && blackUser) {
    await distributeGems(blackUser, whiteUser, game.betAmount, 'win');
  } else if (whiteResult === 'draw' && blackUser) {
    await distributeGems(whiteUser, blackUser, game.betAmount, 'draw');
  }

  game.gemsDistributed = true;
  await game.save();

  if (game.roomId) {
    await Room.findByIdAndUpdate(game.roomId, { status: 'finished' });
  }
}
