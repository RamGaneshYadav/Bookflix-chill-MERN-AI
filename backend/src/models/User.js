const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true, minlength: 8, select: false },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  status: { type: String, enum: ['active', 'suspended', 'banned'], default: 'active' },
  verified: { type: Boolean, default: true },
  provider: { type: String, enum: ['local', 'google', 'facebook'], default: 'local' },
  avatar: { type: String },
  bio: { type: String, maxlength: 280 },
  preferences: {
    genres: [{ type: String }],
    authors: [{ type: String }],
    languages: [{ type: String }],
  },
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
  cart: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
  readingHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
  purchases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
  subscription: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription' },
  notifications: [{
    title: { type: String },
    message: { type: String },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  }],
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  verificationToken: String,
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

userSchema.pre('save', async function save(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
