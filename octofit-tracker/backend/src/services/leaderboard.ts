import Activity from '../models/Activity.js';
import User from '../models/User.js';
import Team from '../models/Team.js';
import { calculateActivityPoints } from './scoring.js';

export async function getLeaderboard() {
  const activities = await Activity.find().populate('userId');

  const totals = new Map<string, { userId: string; name: string; score: number }>();

  for (const activity of activities) {
    const userId = activity.userId?.toString();
    const user = await User.findById(userId);

    if (!userId || !user) continue;

    const score = calculateActivityPoints(
      activity.type,
      activity.durationMinutes,
      activity.distanceKm ?? 0,
    );

    const current = totals.get(userId) ?? { userId, name: user.name, score: 0 };
    current.score += score;
    totals.set(userId, current);
  }

  return Array.from(totals.values())
    .sort((a, b) => b.score - a.score)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}

export async function getTeamLeaderboard() {
  const teams = await Team.find().populate('members');

  const teamScores = await Promise.all(
    teams.map(async (team) => {
      const memberIds = team.members.map((member) => member._id.toString());
      const activities = await Activity.find({ userId: { $in: memberIds } });

      const score = activities.reduce((total, activity) => {
        return total + calculateActivityPoints(
          activity.type,
          activity.durationMinutes,
          activity.distanceKm ?? 0,
        );
      }, 0);

      return {
        teamName: team.name,
        score,
      };
    }),
  );

  return teamScores.sort((a, b) => b.score - a.score);
}
