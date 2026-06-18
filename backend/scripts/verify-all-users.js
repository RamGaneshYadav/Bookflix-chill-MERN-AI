const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const connectDB = require('../src/config/db');
const mongoose = require('mongoose');
const User = require('../src/models/User');

(async () => {
  try {
    await connectDB();
    console.log('[INFO] Connected to MongoDB');

    const result = await User.updateMany(
      { verified: { $ne: true } },
      { $set: { verified: true }, $unset: { verificationToken: "" } }
    );

    // For compatibility with different MongoDB driver result shapes
    const matched = result.matchedCount ?? result.n ?? 0;
    const modified = result.modifiedCount ?? result.nModified ?? 0;

    console.log(`[INFO] Matched ${matched}, modified ${modified} users`);
  } catch (err) {
    console.error('[ERROR] Failed to verify users:', err);
  } finally {
    try {
      await mongoose.disconnect();
    } catch (e) {
      // ignore
    }
    process.exit(0);
  }
})();
