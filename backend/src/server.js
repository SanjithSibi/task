const app = require('./app');
const env = require('./config/env');
const { sequelize } = require('./models');

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');

    const server = app.listen(env.port, () => {
      console.log(`Backend API running on http://localhost:${env.port}`);
    });

    server.on('error', (err) => {
      console.error('Unable to start server:', err.message);
      process.exit(1);
    });

    const shutdown = async (signal) => {
      console.log(`${signal} received. Shutting down server...`);
      server.close(async () => {
        await sequelize.close();
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('Unable to start server:', err.message);
    process.exit(1);
  }
};

startServer();
