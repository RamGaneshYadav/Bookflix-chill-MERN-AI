const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  synopsis: { type: String, required: true },
  description: { type: String, text: true },
  author: { type: String, required: true, index: true },
  authors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Author' }],
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  coverImage: { type: String },
  pdfUrl: { type: String },
  tags: [{ type: String, lowercase: true, trim: true }],
  language: { type: String, default: 'English' },
  publicationDate: Date,
  pageCount: Number,
  price: { type: Number, default: 0 },
  priceINR: { type: Number, default: 0 },
  currency: { type: String, default: 'INR' },
  ratingAverage: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  premium: { type: Boolean, default: false },
  recommendations: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

bookSchema.index({ title: 'text', synopsis: 'text', description: 'text', tags: 1 });
bookSchema.index({ author: 1, language: 1, categories: 1 });





require('./Category');

module.exports = mongoose.model('Book', bookSchema);
