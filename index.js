import { configDotenv } from 'dotenv';
import { connectDb } from './lib/connectDB..js';
import app from './app.js';

configDotenv();

const PORT = process.env.PORT || 3000;

if (!process.env.VERCEL) {
  connectDb()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`The server is running on PORT: ${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to connect to database:', err);
      process.exit(1);
    });
}