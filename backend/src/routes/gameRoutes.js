import express from 'express';
import { getGame, makeMove, resign } from '../controllers/gameController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.get('/:id', getGame);
router.post('/:id/moves', makeMove);
router.post('/:id/resign', resign);

export default router;
