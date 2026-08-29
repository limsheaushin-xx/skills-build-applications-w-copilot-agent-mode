"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateActivityPoints = calculateActivityPoints;
const rules = {
    running: { base: 1.5, distance: 2 },
    walking: { base: 1.2, distance: 1.6 },
    strength: { base: 2 },
    cycling: { base: 1.4, distance: 1.8 },
    other: { base: 1 },
};
function calculateActivityPoints(type, durationMinutes, distanceKm = 0) {
    const rule = rules[type] ?? rules.other;
    const durationPoints = durationMinutes * rule.base;
    const distancePoints = rule.distance ? distanceKm * rule.distance : 0;
    return Math.round(durationPoints + distancePoints);
}
