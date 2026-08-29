"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const WorkoutSuggestion_js_1 = __importDefault(require("../models/WorkoutSuggestion.js"));
const workouts_js_1 = require("../services/workouts.js");
const router = (0, express_1.Router)();
router.get('/', async (req, res) => {
    try {
        const userId = req.query.userId;
        if (!userId) {
            return res.status(400).json({ message: 'userId query param is required' });
        }
        const suggestions = await (0, workouts_js_1.getWorkoutSuggestionsForUser)(userId);
        return res.json({
            message: 'Get workout suggestions',
            data: suggestions,
        });
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to generate workout suggestions',
            error: error.message,
        });
    }
});
router.post('/', async (req, res) => {
    try {
        const { userId, title, description, category, difficulty } = req.body;
        const suggestion = await WorkoutSuggestion_js_1.default.create({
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
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to create workout suggestion',
            error: error.message,
        });
    }
});
exports.default = router;
