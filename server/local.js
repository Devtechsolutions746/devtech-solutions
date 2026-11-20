import app, { connectToDatabase } from './index.js';

const { PORT = 5000 } = process.env;

try {
  await connectToDatabase();
  app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exitCode = 1;
}
