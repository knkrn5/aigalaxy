import mongoose from 'mongoose';

const url = process.env.MONGO_DB;
if (!url) {
  throw new Error('MONGO_DB environment variable is not set');
}

export async function connectMongoDb(dbName: string) {
  if (!dbName) throw new Error('Database name is required');

  // Skip if already connected or connecting
  if (mongoose.connection.readyState === 1) return;
  if (mongoose.connection.readyState === 2) {
    console.log('MongoDB connection is already in progress...');
    return;
  }

  // Setup event listeners for lifecycle monitoring
  mongoose.connection.on('connected', () => {
    console.log(`Successfully connected to MongoDB database: ${dbName}`);
  });

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB runtime connection error:', err);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB connection lost. Attempting to reconnect...');
  });

  try {
    await mongoose.connect(url!, {
      dbName: dbName,
      autoIndex: true
    });
  } catch (err) {
    console.error('Initial MongoDB connection error:', err);
    throw err;
  }
}

// graceful shutdown
async function gracefulShutdown(signal: string) {
  try {
    console.log(`Received ${signal}. Closing MongoDB connection...`);
    await mongoose.disconnect();
    console.log('MongoDB connection closed gracefully');
    process.exit(0);
  } catch (err) {
    console.error('Error closing MongoDB connection:', err);
    process.exit(1);
  }
}

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
