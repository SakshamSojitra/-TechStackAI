import { connectDatabase } from './config/db.js';
import { createApp } from './app.js';

export async function startServer() {
  const app = createApp();
  const port = process.env.PORT || 5000;

  app.listen(port, () => {
    console.log(`TechStack AI API running on port ${port}`);
  });

  connectDatabase().catch((error) => {
    console.error('FULL DATABASE ERROR:');
    console.error(error);
  });
}
