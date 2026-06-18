import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating = 0, size = 12, showNumber = false }) => {
  const stars = [];
  let remaining = Number(rating) || 0;
  for (let i = 0; i < 5; i += 1) {
    if (remaining >= 1) {
      stars.push('full');
      remaining -= 1;
    } else if (remaining >= 0.5) {
      stars.push('half');
      remaining = 0;
    } else {
      stars.push('empty');
    }
  }

  return (
    <span className="inline-flex items-center gap-1">
      {stars.map((s, idx) => (
        <span key={idx} aria-hidden>
          {s === 'full' && <FaStar style={{ width: size, height: size }} className="text-amber-400" />}
          {s === 'half' && <FaStarHalfAlt style={{ width: size, height: size }} className="text-amber-400" />}
          {s === 'empty' && <FaRegStar style={{ width: size, height: size }} className="text-slate-500" />}
        </span>
      ))}
      {showNumber && (
        <span className="text-xs text-slate-400">{Number(rating).toFixed(1)}</span>
      )}
    </span>
  );
};

export default StarRating;
