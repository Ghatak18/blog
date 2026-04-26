import {config, connectDatabase, configureCloudinary, isDev} from './config';
async function main(){
    console.log(`Starting server in ${config.NODE_ENV} mode`);

    console.log('environment variable validated');
    await connectDatabase();
    configureCloudinary();
    console.log('all services initiated');
}

main().catch((error) => {
  console.error('Failed to start:', error);
  process.exit(1);
});