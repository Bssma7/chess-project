import express from 'express';
import {
  createRoom,
  listRooms,
  joinRoom,
  getRoom,
} from '../controllers/roomController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.post('/', createRoom);
router.get('/', listRooms);
router.post('/join', joinRoom);
router.get('/:id', getRoom);

export default router;
