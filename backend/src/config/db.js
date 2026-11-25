import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServer = null;

/**
 * Connects to MongoDB Atlas/local URI, or falls back to mongodb-memory-server
 * when USE_IN_MEMORY_DB=true or MONGO_URI is empty in non-production.
 */
export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return { inMemory: Boolean(memoryServer) };
  }

  let uri = env.mongoUri;
  let inMemory = false;

  if (!uri && (env.useInMemoryDb || env.nodeEnv !== 'production')) {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
    inMemory = true;
    console.log('[DB] Started in-memory MongoDB instance for local development/testing.');
  }

  if (!uri) {
    throw new Error('MONGO_URI is required when not using in-memory database.');
  }

  await mongoose.connect(uri, {
    autoIndex: true,
  });

  console.log(`[DB] Connected to MongoDB (${inMemory ? 'in-memory' : 'external'})`);
  return { inMemory };
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
