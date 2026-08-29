"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leaderboard_js_1 = require("../services/leaderboard.js");
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    try {
        const leaderboard = await (0, leaderboard_js_1.getLeaderboard)();
        res.json({
            message: 'Get leaderboard',
            data: leaderboard,
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Unable to compute leaderboard',
            error: error.message,
        });
    }
});
router.get('/team', async (_req, res) => {
    try {
        const leaderboard = await (0, leaderboard_js_1.getTeamLeaderboard)();
        res.json({
            message: 'Get team leaderboard',
            data: leaderboard,
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Unable to compute team leaderboard',
            error: error.message,
        });
    }
});
exports.default = router;
