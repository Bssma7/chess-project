import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema(
  {
    gameId: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    body: { type: String, required: true, maxlength: 500 },
  },
  { timestamps: true }
);

export default mongoose.model('ChatMessage', chatMessageSchema);
