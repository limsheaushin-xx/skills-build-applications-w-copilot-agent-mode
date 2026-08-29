"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Team_js_1 = __importDefault(require("../models/Team.js"));
const User_js_1 = __importDefault(require("../models/User.js"));
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    try {
        const teams = await Team_js_1.default.find().populate('members', 'name email level');
        res.json({
            message: 'List teams',
            data: teams,
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Unable to fetch teams',
            error: error.message,
        });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const team = await Team_js_1.default.findById(req.params.id).populate('members', 'name email level');
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }
        return res.json({
            message: 'Get team details',
            data: team,
        });
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to fetch team',
            error: error.message,
        });
    }
});
router.post('/', async (req, res) => {
    try {
        const { name, coachId, members } = req.body;
        const team = await Team_js_1.default.create({
            name,
            coachId,
            members,
        });
        if (members?.length) {
            await User_js_1.default.updateMany({ _id: { $in: members } }, { $set: { teamId: team._id } });
        }
        return res.status(201).json({
            message: 'Create team',
            data: team,
        });
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to create team',
            error: error.message,
        });
    }
});
router.post('/:id/members', async (req, res) => {
    try {
        const { userId } = req.body;
        const team = await Team_js_1.default.findById(req.params.id);
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }
        const user = await User_js_1.default.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (!team.members.some((memberId) => memberId.toString() === userId)) {
            team.members.push(user._id);
            await team.save();
            user.teamId = team._id;
            await user.save();
        }
        return res.json({
            message: 'Add member to team',
            data: team,
        });
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to add member to team',
            error: error.message,
        });
    }
});
exports.default = router;
