import mongoose from 'mongoose';
import User from '../models/User.js';
import Team from '../models/Team.js';
import Activity from '../models/Activity.js';
import { calculateActivityPoints, type ActivityType } from '../services/scoring.js';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await User.deleteMany({});
    await Team.deleteMany({});
    await Activity.deleteMany({});

    const teacher = await User.create({
      name: 'Coach Taylor',
      email: 'coach@merington.com',
      passwordHash: 'hashed-password',
      role: 'teacher',
      level: 'advanced',
    });

    const users = await User.insertMany([
      {
        name: 'Ava Patel',
        email: 'ava@merington.com',
        passwordHash: 'hashed-password',
        role: 'student',
        level: 'advanced',
      },
      {
        name: 'Mateo Ruiz',
        email: 'mateo@merington.com',
        passwordHash: 'hashed-password',
        role: 'student',
        level: 'intermediate',
      },
      {
        name: 'Zoe Kim',
        email: 'zoe@merington.com',
        passwordHash: 'hashed-password',
        role: 'student',
        level: 'beginner',
      },
    ]);

    const blueSharks = await Team.create({
      name: 'Blue Sharks',
      coachId: teacher._id,
      members: users.map((user) => user._id),
      points: 0,
    });

    const sampleActivities: Array<{
      userId: mongoose.Types.ObjectId;
      type: ActivityType;
      durationMinutes: number;
      distanceKm?: number;
      caloriesBurned?: number;
    }> = [
      {
        userId: users[0]._id,
        type: 'running',
        durationMinutes: 35,
        distanceKm: 5,
        caloriesBurned: 280,
      },
      {
        userId: users[1]._id,
        type: 'walking',
        durationMinutes: 50,
        distanceKm: 4.3,
        caloriesBurned: 220,
      },
      {
        userId: users[2]._id,
        type: 'strength',
        durationMinutes: 30,
        caloriesBurned: 260,
      },
    ];

    const insertedActivities = await Activity.insertMany(sampleActivities);

    const totalTeamPoints = insertedActivities.reduce((total, activity) => {
      return total + calculateActivityPoints(
        activity.type,
        activity.durationMinutes,
        activity.distanceKm ?? 0,
      );
    }, 0);

    await Team.findByIdAndUpdate(blueSharks._id, { points: totalTeamPoints });

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

void seedDatabase();
