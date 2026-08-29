import { Router } from 'express';
import { getLeaderboard, getTeamLeaderboard } from '../services/leaderboard.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const leaderboard = await getLeaderboard();
    res.json({
      message: 'Get leaderboard',
      data: leaderboard,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to compute leaderboard',
      error: (error as Error).message,
    });
  }
});

router.get('/team', async (_req, res) => {
  try {
    const leaderboard = await getTeamLeaderboard();
    res.json({
      message: 'Get team leaderboard',
      data: leaderboard,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to compute team leaderboard',
      error: (error as Error).message,
    });
  }
});

export default router;
