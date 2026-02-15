import Game from '../models/Game.js';
import Room from '../models/Room.js';
import User from '../models/User.js';
import { updateUserAfterGame, distributeGems } from './progressionService.js';

export async function checkAbandonedGames() {
  try {
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
    const pausedGames = await Game.find({ status: 'paused' });

    for (const game of pausedGames) {
      const whiteLeft = !game.whiteSeated && game.whiteLastSeen && game.whiteLastSeen < thirtyMinutesAgo;
      const blackLeft = !game.blackSeated && game.blackLastSeen && game.blackLastSeen < thirtyMinutesAgo;

      if (whiteLeft && blackLeft) {
        game.status = 'abandoned';
        await game.save();
        console.log(`Game ${game._id} marked as abandoned`);
      } else if (whiteLeft && game.blackSeated && !game.gemsDistributed) {
        game.status = 'abandoned';
        game.winnerId = game.blackId;
        const whiteUser = await User.findById(game.whiteId);
        const blackUser = await User.findById(game.blackId);
        if (whiteUser) await updateUserAfterGame(whiteUser, 'loss', game.betAmount);
        if (blackUser) await updateUserAfterGame(blackUser, 'win', game.betAmount);
        if (blackUser && whiteUser) await distributeGems(blackUser, whiteUser, game.betAmount, 'win');
        game.gemsDistributed = true;
        await game.save();
        console.log(`Game ${game._id}: black wins (white left 30+ min ago)`);
      } else if (blackLeft && game.whiteSeated && !game.gemsDistributed) {
        game.status = 'abandoned';
        game.winnerId = game.whiteId;
        const whiteUser = await User.findById(game.whiteId);
        const blackUser = game.blackId ? await User.findById(game.blackId) : null;
        if (whiteUser) await updateUserAfterGame(whiteUser, 'win', game.betAmount);
        if (blackUser) await updateUserAfterGame(blackUser, 'loss', game.betAmount);
        if (whiteUser && blackUser) await distributeGems(whiteUser, blackUser, game.betAmount, 'win');
        game.gemsDistributed = true;
        await game.save();
        console.log(`Game ${game._id}: white wins (black left 30+ min ago)`);
      }
    }
  } catch (err) {
    console.error('Error checking abandoned games:', err);
  }
}

export async function expireOldWaitingRooms() {
  try {
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
    const oldWaitingRooms = await Room.find({
      status: 'waiting',
      createdAt: { $lt: thirtyMinutesAgo },
    });

    for (const room of oldWaitingRooms) {
      const game = await Game.findOne({ roomId: room._id });

      if (room.betAmount > 0 && room.createdBy) {
        const creator = await User.findById(room.createdBy);
        if (creator) {
          creator.gems += room.betAmount;
          await creator.save();
        }
      }

      room.status = 'finished';
      await room.save();

      if (game) {
        game.status = 'abandoned';
        await game.save();
      }

      console.log(`Room ${room.code} expired (created > 30 min ago)`);
    }
  } catch (err) {
    console.error('Error expiring old waiting rooms:', err);
  }
}

export function startGameCleanup() {
  checkAbandonedGames();
  expireOldWaitingRooms();
  setInterval(checkAbandonedGames, 2 * 60 * 1000);
  setInterval(expireOldWaitingRooms, 2 * 60 * 1000);
  console.log('Game cleanup scheduler started (runs every 2 minutes)');
}
