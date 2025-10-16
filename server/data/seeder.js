import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Book } from '../models/Book.js';
import { sampleBooks } from './books.js';

dotenv.config();

async function seed() {
  await connectDB();
  await User.deleteMany();
  await Book.deleteMany();

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password',
    isAdmin: true
  });

  const user = await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password',
    isAdmin: false
  });

  await Book.insertMany(sampleBooks);
  console.log('Seeded:', { admin: admin.email, user: user.email, books: sampleBooks.length });
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});


