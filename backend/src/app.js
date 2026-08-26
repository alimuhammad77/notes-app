const express = require('express');
const cors = require('cors');
const notesRouter = require('./notes.routes');

function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.get('/health', (req, res) => res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() }));
  app.use('/api/notes', notesRouter);
  app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
  return app;
}

module.exports = createApp;
