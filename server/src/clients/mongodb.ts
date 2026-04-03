import { MongoClient } from 'mongodb';

process.loadEnvFile('.env');

const url = process.env.MONGO_DB;
if (!url) throw new Error('MONGO_DB_URL is not set');
const client = new MongoClient(url);

export async function connectDb(dbName: string) {
  try {
    const mc = await client.connect();
    return mc.db(dbName);
  } catch (err) {
    console.error('MongoDB connection error:', err);
    throw err;
  }
}

export async function closeDb() {
  await client.close();
}

process.on('SIGINT', async () => {
  try {
    await closeDb();
    console.log('MongoDB connection closed gracefully');
    process.exit(0);
  } catch (err) {
    console.error('Error closing MongoDB connection:', err);
    process.exit(1);
  }
});
