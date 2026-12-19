import mongoose from 'mongoose';

import app from './app.js';
import connectDatabase from './config/database.js';
import environment from './config/environment.js';
import logger from './config/logger.js';

let server;

const startServer = async () => {
  try {
    await connectDatabase();

    server = app.listen(environment.port, () => {
      logger.info(
        `Task Management Service running on port ${environment.port}`
      );
    });
  } catch (error) {
    logger.error(
      { error: error.message },
      'Failed to start application'
    );

    process.exit(1);
  }
};

const shutdown = async (signal) => {
  logger.info(`${signal} received. Shutting down gracefully`);

  if (server) {
    server.close(async () => {
      await mongoose.connection.close();

      logger.info('MongoDB connection closed');
      logger.info('Application shutdown completed');

      process.exit(0);
    });
  }
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

startServer();