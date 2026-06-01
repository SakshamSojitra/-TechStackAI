import './config/env.js';

const { startServer } = await import('./bootstrap.js');
await startServer();
