import app from './app.js';
import connectDatabase from './config/database.js';

const port = Number(process.env.PORT ?? 8000);

async function startServer() {
  try {
    await connectDatabase();

    app.listen(port, () => {
      console.log(`OctoFit Tracker API is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start OctoFit Tracker API:', error);
    process.exit(1);
  }
}

void startServer();
