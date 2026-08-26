require('dotenv').config();
const createApp = require('./app');
const { initDb } = require('./db');

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await initDb();
    const app = createApp();
    app.listen(PORT, () => console.log(`Notes API running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start:', err.message);
    process.exit(1);
  }
}

start();
