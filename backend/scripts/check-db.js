const dotenv = require('dotenv');
const connectDB = require('../src/config/db');

dotenv.config();

(async () => {
  const uri = process.env.MONGO_URI || "mongodb+srv://ramganesh02:ramganesh02@cluster0.vsw6qkq.mongodb.net/?appName=Cluster0"
  console.log('MONGO_URI present:', !!uri);
  if (!uri) {
    console.error('MONGO_URI not set in environment or .env');
    process.exit(1);
  }

  try {
    const conn = await connectDB();
    console.log('Connected to MongoDB:', conn.host || conn.client?.s?.options?.hosts || 'unknown');
    await conn.close();
    process.exit(0);
  } catch (err) {
    console.error('DB connection failed:', err.message || err);
    process.exit(1);
  }
})();
