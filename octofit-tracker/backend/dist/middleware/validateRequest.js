"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = validateRequest;
function validateRequest(requiredFields) {
    return (req, res, next) => {
        const body = req.body ?? {};
        const missingFields = requiredFields.filter((field) => {
            const value = body[field];
            return value === undefined || value === null || value === '';
        });
        if (missingFields.length > 0) {
            return res.status(400).json({
                message: 'Missing required fields',
                missingFields,
            });
        }
        return next();
    };
}
