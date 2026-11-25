import { connectDB, disconnectDB } from '../config/db.js';
import { runSeed } from './seedData.js';

async function main() {
  try {
    await connectDB();
    await runSeed({ force: true });
    await disconnectDB();
    process.exit(0);
  } catch (err) {
    console.error('[Seed Failed]', err);
    process.exit(1);
  }
}

main();
