"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_js_1 = __importDefault(require("./app.js"));
const database_js_1 = __importDefault(require("./config/database.js"));
const port = Number(process.env.PORT ?? 8000);
async function startServer() {
    try {
        await (0, database_js_1.default)();
        app_js_1.default.listen(port, () => {
            console.log(`OctoFit Tracker API is running on http://localhost:${port}`);
        });
    }
    catch (error) {
        console.error('Failed to start OctoFit Tracker API:', error);
        process.exit(1);
    }
}
void startServer();
