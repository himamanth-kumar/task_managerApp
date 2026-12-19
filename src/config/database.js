import mongoose from 'mongoose';

import environment from './environment.js';
import logger from './logger.js';

const connectDatabase = async () => {
  try {
    await mongoose.connect(environment.mongodbUri);

    logger.info('MongoDB connected successfully');
  } catch (error) {
    logger.error(
      { error: error.message },
      'MongoDB connection failed'
    );

    process.exit(1);
  }
};

export default connectDatabase;