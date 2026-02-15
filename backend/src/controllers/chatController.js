import ChatMessage from '../models/ChatMessage.js';

export const getMessages = async (req, res) => {
  try {
    const messages = await ChatMessage.find({ gameId: req.params.id })
      .populate('userId', 'name email')
      .sort({ createdAt: 1 })
      .limit(100)
      .lean();
    res.json({ success: true, messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { body } = req.body;
    if (!body?.trim()) return res.status(400).json({ success: false, message: 'Message body required' });

    const msg = await ChatMessage.create({
      gameId: req.params.id,
      userId: req.user._id,
      body: body.trim().slice(0, 500),
    });
    const populated = await ChatMessage.findById(msg._id).populate('userId', 'name email').lean();
    res.status(201).json({ success: true, message: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
