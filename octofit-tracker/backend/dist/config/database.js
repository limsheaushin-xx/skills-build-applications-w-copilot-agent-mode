"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
const connectDatabase = async () => {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        return mongoose_1.default.connection;
    }
    catch (error) {
        console.error('Error connecting to octofit_db:', error);
        throw error;
    }
};
mongoose_1.default.connection.on('error', (error) => {
    console.error('MongoDB connection error:', error);
});
exports.default = connectDatabase;
