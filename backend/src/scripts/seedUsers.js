import 'dotenv/config';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';

const TEST_USERS = [
  { name: 'Player One', email: 'player1@test.com', password: '123456' },
  { name: 'Player Two', email: 'player2@test.com', password: '123456' },
  { name: 'Admin', email: 'admin@test.com', password: '123456' },
];

async function seed() {
  try {
    await connectDB();
    for (const data of TEST_USERS) {
      const existing = await User.findOne({ email: data.email });
      if (existing) {
        console.log(`User already exists: ${data.email}`);
        continue;
      }
      await User.create(data);
      console.log(`Created user: ${data.email}`);
    }
    console.log('Seed done. You can login with:');
    console.log('  player1@test.com / 123456');
    console.log('  player2@test.com / 123456');
    console.log('  admin@test.com / 123456');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

seed();
