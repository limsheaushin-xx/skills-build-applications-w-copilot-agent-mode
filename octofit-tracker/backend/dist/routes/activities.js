"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Activity_js_1 = __importDefault(require("../models/Activity.js"));
const User_js_1 = __importDefault(require("../models/User.js"));
const scoring_js_1 = require("../services/scoring.js");
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    try {
        const activities = await Activity_js_1.default.find().populate('userId', 'name email');
        res.json({
            message: 'List activities',
            data: activities,
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Unable to fetch activities',
            error: error.message,
        });
    }
});
router.post('/', async (req, res) => {
    try {
        const { userId, type, durationMinutes, distanceKm, caloriesBurned, notes, date } = req.body;
        const userExists = await User_js_1.default.findById(userId);
        if (!userExists) {
            return res.status(404).json({ message: 'User not found' });
        }
        const activity = await Activity_js_1.default.create({
            userId,
            type,
            durationMinutes,
            distanceKm,
            caloriesBurned,
            notes,
            date: date ?? new Date(),
        });
        const points = (0, scoring_js_1.calculateActivityPoints)(type, durationMinutes, distanceKm ?? 0);
        return res.status(201).json({
            message: 'Log activity',
            data: {
                ...activity.toObject(),
                points,
            },
        });
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to log activity',
            error: error.message,
        });
    }
});
router.get('/summary', async (req, res) => {
    try {
        const userId = req.query.userId;
        const filter = userId ? { userId } : {};
        const activities = await Activity_js_1.default.find(filter);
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
    }
    catch (error) {
        res.status(500).json({
            message: 'Unable to fetch activity summary',
            error: error.message,
        });
    }
});
exports.default = router;
