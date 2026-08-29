import Activity from '../models/Activity.js';
import User from '../models/User.js';

export async function getWorkoutSuggestionsForUser(userId: string) {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  const recentActivities = await Activity.find({ userId }).sort({ date: -1 }).limit(5);

  const level = user.level ?? 'beginner';
  const recentTypes = recentActivities.map((activity) => activity.type);

  const suggestions = [
    {
      title: `${level.charAt(0).toUpperCase() + level.slice(1)} cardio circuit`,
      description: 'A short session focused on pacing, stamina, and consistency.',
      category: 'cardio',
      difficulty: level === 'advanced' ? 'hard' : level === 'intermediate' ? 'moderate' : 'easy',
    },
    {
      title: 'Strength balance session',
      description: 'Target major muscle groups with balanced upper and lower body work.',
      category: 'strength',
      difficulty: 'moderate',
    },
  ];

  if (recentTypes.includes('running') || recentTypes.includes('cycling')) {
    suggestions.push({
      title: 'Endurance recovery block',
      description: 'A lower intensity set to recover while keeping the body moving.',
      category: 'recovery',
      difficulty: 'easy',
    });
  }

  return suggestions;
}
