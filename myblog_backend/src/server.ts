import app from './app';
import { config, connectDatabase, configureCloudinary, isDev } from './config';

async function main() {
  console.log(`\n🚀 Starting server in ${config.NODE_ENV} mode\n`);

  // Connect to MongoDB
  await connectDatabase();

  // Configure Cloudinary
  configureCloudinary();

  // Start Express
  app.listen(config.PORT, () => {
    console.log(`\n✅ Server running on http://localhost:${config.PORT}`);
    console.log(`📚 API base: http://localhost:${config.PORT}/api/v1`);
    if (isDev) {
      console.log(`🏥 Health: http://localhost:${config.PORT}/health\n`);
    }
  });
}

main().catch((error) => {
  console.error('❌ Failed to start:', error);
  process.exit(1);
});