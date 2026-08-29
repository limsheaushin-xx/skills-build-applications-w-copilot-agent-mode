"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const User_js_1 = __importDefault(require("../models/User.js"));
const Team_js_1 = __importDefault(require("../models/Team.js"));
const Activity_js_1 = __importDefault(require("../models/Activity.js"));
const scoring_js_1 = require("../services/scoring.js");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await User_js_1.default.deleteMany({});
        await Team_js_1.default.deleteMany({});
        await Activity_js_1.default.deleteMany({});
        const teacher = await User_js_1.default.create({
            name: 'Coach Taylor',
            email: 'coach@merington.com',
            passwordHash: 'hashed-password',
            role: 'teacher',
            level: 'advanced',
        });
        const users = await User_js_1.default.insertMany([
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
        const blueSharks = await Team_js_1.default.create({
            name: 'Blue Sharks',
            coachId: teacher._id,
            members: users.map((user) => user._id),
            points: 0,
        });
        const sampleActivities = [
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
        const insertedActivities = await Activity_js_1.default.insertMany(sampleActivities);
        const totalTeamPoints = insertedActivities.reduce((total, activity) => {
            return total + (0, scoring_js_1.calculateActivityPoints)(activity.type, activity.durationMinutes, activity.distanceKm ?? 0);
        }, 0);
        await Team_js_1.default.findByIdAndUpdate(blueSharks._id, { points: totalTeamPoints });
        console.log('Database seeding complete');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
void seedDatabase();
