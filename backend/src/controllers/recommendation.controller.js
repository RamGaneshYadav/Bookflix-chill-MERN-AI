const Book = require('../models/Book');

exports.getSimilarBooks = async (req, res) => {
  const current = await Book.findById(req.params.bookId).lean();
  if (!current) return res.status(404).json({ message: 'Book not found' });

  const similar = await Book.find({
    _id: { $ne: current._id },
    $or: [
      { tags: { $in: current.tags } },
      { categories: { $in: current.categories } },
      { author: current.author },
    ],
  })
    .limit(10)
    .lean();

  res.json({ similar });
};

exports.getHybridRecommendations = async (req, res) => {
  const user = req.user;
  const contentBased = await Book.find({ tags: { $in: user.preferences?.genres || [] } }).limit(6).lean();
  const collaborative = await Book.find({ _id: { $nin: user.favorites } }).sort({ likes: -1 }).limit(6).lean();

  res.json({ feed: [...contentBased, ...collaborative] });
};
