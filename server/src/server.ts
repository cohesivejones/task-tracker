import express from 'express';
import cors from 'cors';
import path from 'path';
import tasksRouter from './routes/tasks';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/tasks', tasksRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Serve static files from the public directory
// In production (compiled), __dirname is /app/server/dist/server/src
// In development, __dirname is /path/to/server/src
const publicPath = process.env.NODE_ENV === 'production'
  ? path.join(__dirname, '../../../public')
  : path.join(__dirname, '../public');

app.use(express.static(publicPath));

// Serve index.html for all other routes (SPA support)
app.use((req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
