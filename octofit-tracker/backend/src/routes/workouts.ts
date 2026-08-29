import { Router } from 'express';
import WorkoutSuggestion from '../models/WorkoutSuggestion.js';
import { getWorkoutSuggestionsForUser } from '../services/workouts.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId as string | undefined;

    if (!userId) {
      return res.status(400).json({ message: 'userId query param is required' });
    }

    const suggestions = await getWorkoutSuggestionsForUser(userId);
    return res.json({
      message: 'Get workout suggestions',
      data: suggestions,
    });
  } catch (error) {
    return res.status(400).json({
      message: 'Unable to generate workout suggestions',
      error: (error as Error).message,
    });
  }
});

router.post('/', async (req, res) => {
  try {
    const { userId, title, description, category, difficulty } = req.body;

    const suggestion = await WorkoutSuggestion.create({
      userId,
      title,
      description,
      category,
      difficulty,
    });

    return res.status(201).json({
      message: 'Create workout suggestion',
      data: suggestion,
    });
  } catch (error) {
    return res.status(400).json({
      message: 'Unable to create workout suggestion',
      error: (error as Error).message,
    });
  }
});

export default router;
