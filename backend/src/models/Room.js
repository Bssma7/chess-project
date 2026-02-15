import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['waiting', 'playing', 'finished'],
      default: 'waiting',
    },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    betAmount: { type: Number, default: 0 },
    visibility: {
      type: String,
      enum: ['public', 'private'],
      default: 'public',
    },
    gameType: {
      type: String,
      enum: ['standard', 'blitz', 'rapid', 'bullet'],
      default: 'standard',
    },
    expiresAt: { type: Date, default: null },
    activeViewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

roomSchema.statics.generateCode = function () {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
};

export default mongoose.model('Room', roomSchema);
