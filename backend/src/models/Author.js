const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: true },
  biography: { type: String, trim: true },
  photo: { type: String },
  books: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Author', authorSchema);
