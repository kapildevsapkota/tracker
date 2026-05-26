import { MongoClient, Db, MongoClientOptions } from 'mongodb';

// MongoDB Connection Configuration
const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || 'pcos-tracker';

// Note: MONGODB_URI is optional. If not provided, MongoDB features will not be available.
// This allows the app to build and run with local storage only.

// Global MongoDB Connection Cache
let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

/**
 * Connect to MongoDB with connection pooling
 * Reuses existing connections to avoid creating new ones on each request
 */
async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  // Check if MongoDB URI is configured
  if (!MONGODB_URI) {
    throw new Error(
      'MongoDB is not configured. Add MONGODB_URI to your environment variables. ' +
      'See MONGODB_SETUP.md for setup instructions.'
    );
  }

  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  try {
    const clientOptions: MongoClientOptions = {
      retryWrites: true,
      w: 'majority',
      maxPoolSize: 10,
      minPoolSize: 2,
    };

    const client = new MongoClient(MONGODB_URI, clientOptions);

    // Connect to the database
    await client.connect();

    // Verify the connection
    const admin = client.db().admin();
    await admin.ping();

    console.log('[MongoDB] ✓ Connected successfully');

    const db = client.db(MONGODB_DB);

    // Cache the connection
    cachedClient = client;
    cachedDb = db;

    return { client, db };
  } catch (error) {
    console.error('[MongoDB] ✗ Connection failed:', error);
    throw error;
  }
}

/**
 * Close MongoDB connection
 */
async function closeDatabase(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
    console.log('[MongoDB] ✓ Connection closed');
  }
}

/**
 * Get the database instance
 */
export async function getDatabase(): Promise<Db> {
  const { db } = await connectToDatabase();
  return db;
}

/**
 * Get the MongoDB client
 */
export async function getMongoClient(): Promise<MongoClient> {
  const { client } = await connectToDatabase();
  return client;
}

export { connectToDatabase, closeDatabase };
