import { Router } from 'express';
import {
  getAllGames,
  getGameById,
  createGame,
  deleteGame,
} from '../controllers/gameController.js';

const router = Router();

router.get('/', getAllGames);
router.get('/:id', getGameById);
router.post('/', createGame);
router.delete('/:id', deleteGame);

export default router;