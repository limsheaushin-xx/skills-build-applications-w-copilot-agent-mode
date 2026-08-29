import { Router } from 'express';
import Activity from '../models/Activity.js';
import User from '../models/User.js';
import { calculateActivityPoints } from '../services/scoring.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const activities = await Activity.find().populate('userId', 'name email');
    res.json({
      message: 'List activities',
      data: activities,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch activities',
      error: (error as Error).message,
    });
  }
});

router.post('/', async (req, res) => {
  try {
    const { userId, type, durationMinutes, distanceKm, caloriesBurned, notes, date } = req.body;

    const userExists = await User.findById(userId);
    if (!userExists) {
      return res.status(404).json({ message: 'User not found' });
    }

    const activity = await Activity.create({
      userId,
      type,
      durationMinutes,
      distanceKm,
      caloriesBurned,
      notes,
      date: date ?? new Date(),
    });

    const points = calculateActivityPoints(type, durationMinutes, distanceKm ?? 0);

    return res.status(201).json({
      message: 'Log activity',
      data: {
        ...activity.toObject(),
        points,
      },
    });
  } catch (error) {
    return res.status(400).json({
      message: 'Unable to log activity',
      error: (error as Error).message,
    });
  }
});

router.get('/summary', async (req, res) => {
  try {
    const userId = req.query.userId as string | undefined;
    const filter = userId ? { userId } : {};

    const activities = await Activity.find(filter);
    const totalMinutes = activities.reduce((sum, activity) => sum + activity.durationMinutes, 0);
    const totalDistanceKm = activities.reduce((sum, activity) => sum + (activity.distanceKm ?? 0), 0);

    res.json({
      message: 'Get activity summary',
      data: {
        totalMinutes,
        totalDistanceKm,
        activityCount: activities.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch activity summary',
      error: (error as Error).message,
    });
  }
});

export default router;
