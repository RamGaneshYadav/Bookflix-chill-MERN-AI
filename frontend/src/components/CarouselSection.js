import { motion } from 'framer-motion';
import BookCard from './BookCard';

const CarouselSection = ({ title, books }) => {
  return (
    <section className="space-y-4 px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <span className="text-sm text-slate-400">{books.length} titles</span>
      </div>
      <motion.div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {books.map((book) => (
          <motion.div key={book._id} whileHover={{ y: -4 }}>
            <BookCard book={book} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default CarouselSection;
