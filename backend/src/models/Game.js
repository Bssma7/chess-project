import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema(
  {
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
    whiteId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    blackId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    fen: { type: String, default: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1' },
    status: {
      type: String,
      enum: ['waiting', 'active', 'paused', 'abandoned', 'checkmate', 'stalemate', 'draw', 'resignation'],
      default: 'waiting',
    },
    winnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    betAmount: { type: Number, default: 0 },
    gemsDistributed: { type: Boolean, default: false },
    whiteSeated: { type: Boolean, default: true },
    blackSeated: { type: Boolean, default: false },
    whiteLastSeen: { type: Date, default: Date.now },
    blackLastSeen: { type: Date, default: null },
    viewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

export default mongoose.model('Game', gameSchema);
