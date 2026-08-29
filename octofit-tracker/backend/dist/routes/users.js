"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const User_js_1 = __importDefault(require("../models/User.js"));
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    try {
        const users = await User_js_1.default.find().select('-passwordHash');
        res.json({
            message: 'List users',
            data: users,
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Unable to fetch users',
            error: error.message,
        });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const user = await User_js_1.default.findById(req.params.id).select('-passwordHash');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.json({
            message: 'Get user details',
            data: user,
        });
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to find user',
            error: error.message,
        });
    }
});
router.post('/', async (req, res) => {
    try {
        const { name, email, passwordHash, role, level } = req.body;
        const user = await User_js_1.default.create({
            name,
            email,
            passwordHash,
            role,
            level,
        });
        res.status(201).json({
            message: 'Create user',
            data: user,
        });
    }
    catch (error) {
        res.status(400).json({
            message: 'Unable to create user',
            error: error.message,
        });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const user = await User_js_1.default.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        }).select('-passwordHash');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.json({
            message: 'Update user profile',
            data: user,
        });
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to update user',
            error: error.message,
        });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const user = await User_js_1.default.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.json({
            message: 'Delete user',
            userId: req.params.id,
        });
    }
    catch (error) {
        return res.status(400).json({
            message: 'Unable to delete user',
            error: error.message,
        });
    }
});
exports.default = router;
