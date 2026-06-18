const app = require('./app');
const connectDB = require('./config/db');
const logger = require('./utils/logger');
const dotenv = require('dotenv');

dotenv.config({ override: true });

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    const server = app.listen(PORT, () => {
      logger.info(`Bookflix & Chill backend running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });

    server.on('error', (err) => {
      if (err && err.code === 'EADDRINUSE') {
        logger.error(`Port ${PORT} is already in use. Please free the port or set a different PORT environment variable.`);
        process.exit(1);
      }
      logger.error('Server error', err);
      process.exit(1);
    });
  })
  .catch((err) => {
    logger.error('Server startup failed', err);
    process.exit(1);
  });
