import express from 'express';
import connectDB from './config/database.js';
import { startScheduler } from './scheduler/scheduler.js';
import worker1 from './workers/data-processing.worker.js';
import worker2 from './workers/fetch-processing.worker.js';
import router from './fetch-api.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Worker API is running');
});

// Connect to database
connectDB();
app.use('/api/workers', router);

// Start scheduler
//startScheduler();

// Start workers
worker1;
worker2;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});