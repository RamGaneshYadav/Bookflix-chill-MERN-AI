const dotenv = require('dotenv');
const connectDB = require('../src/config/db');
const Book = require('../src/models/Book');
const bookSeed = require('../src/data/bookSeed');

dotenv.config({ override: true });

const run = async () => {
  const db = await connectDB();

  const existingCount = await Book.countDocuments();
  if (existingCount > 0 && !process.argv.includes('--force')) {
    console.log(`Book collection already contains ${existingCount} documents.`);
    console.log('Run `npm run seed -- --force` to clear and reseed the books collection.');
    await db.close();
    process.exit(0);
  }

  if (existingCount > 0 && process.argv.includes('--force')) {
    console.log('Clearing existing book documents...');
    await Book.deleteMany({});
  }

  const books = await Book.create(bookSeed);
  console.log(`Inserted ${books.length} book documents.`);

  await db.close();
  process.exit(0);
};

run().catch((error) => {
  console.error('Failed to seed books:', error);
  process.exit(1);
});
