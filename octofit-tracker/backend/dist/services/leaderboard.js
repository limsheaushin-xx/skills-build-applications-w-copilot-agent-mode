"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeaderboard = getLeaderboard;
exports.getTeamLeaderboard = getTeamLeaderboard;
const Activity_js_1 = __importDefault(require("../models/Activity.js"));
const User_js_1 = __importDefault(require("../models/User.js"));
const Team_js_1 = __importDefault(require("../models/Team.js"));
const scoring_js_1 = require("./scoring.js");
async function getLeaderboard() {
    const activities = await Activity_js_1.default.find().populate('userId');
    const totals = new Map();
    for (const activity of activities) {
        const userId = activity.userId?.toString();
        const user = await User_js_1.default.findById(userId);
        if (!userId || !user)
            continue;
        const score = (0, scoring_js_1.calculateActivityPoints)(activity.type, activity.durationMinutes, activity.distanceKm ?? 0);
        const current = totals.get(userId) ?? { userId, name: user.name, score: 0 };
        current.score += score;
        totals.set(userId, current);
    }
    return Array.from(totals.values())
        .sort((a, b) => b.score - a.score)
        .map((entry, index) => ({ ...entry, rank: index + 1 }));
}
async function getTeamLeaderboard() {
    const teams = await Team_js_1.default.find().populate('members');
    const teamScores = await Promise.all(teams.map(async (team) => {
        const memberIds = team.members.map((member) => member._id.toString());
        const activities = await Activity_js_1.default.find({ userId: { $in: memberIds } });
        const score = activities.reduce((total, activity) => {
            return total + (0, scoring_js_1.calculateActivityPoints)(activity.type, activity.durationMinutes, activity.distanceKm ?? 0);
        }, 0);
        return {
            teamName: team.name,
            score,
        };
    }));
    return teamScores.sort((a, b) => b.score - a.score);
}
