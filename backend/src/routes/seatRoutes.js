import express from 'express';
import { sitInGame, leaveGameSeat, updateLastSeen } from '../controllers/seatController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.post('/:gameId/sit', sitInGame);
router.post('/:gameId/leave-seat', leaveGameSeat);
router.post('/:gameId/heartbeat', updateLastSeen);

export default router;
