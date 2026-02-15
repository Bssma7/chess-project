import mongoose from 'mongoose';

const moveSchema = new mongoose.Schema(
  {
    gameId: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    promotion: { type: String, default: null },
    san: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('Move', moveSchema);
