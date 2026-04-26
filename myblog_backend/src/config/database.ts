import mongoose, { mongo } from "mongoose";
import {config,isDev} from './env'

export async function connectDatabase(): Promise<void>{
    const uri = config.MONGODB_URI;

    mongoose.set('strictQuery',true);

    mongoose.connection.on('connected',()=>{
        console.log('mongodb connected successfully');
    });

    mongoose.connection.on('error',(error) =>{
        console.error('mongodb connection error:', error.messaage);

    });

    mongoose.connection.on('disconnected',() => {
        console.warn('mongodb disconnected');
    });

    process.on('SIGINT', async() =>{
        await mongoose.connection.close();
        console.log('mongodb connection closed due to app termination');
        process.exit(0);
    });
    try {
  await mongoose.connect(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 30000,
    connectTimeoutMS: 30000,
    socketTimeoutMS: 45000,
    ssl: true,
    retryWrites: true,
    w: 'majority',
  });
  // ...
} catch (error) {
  console.error('❌ Failed to connect to MongoDB');
  
  // Log more details
  if (error instanceof Error) {
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
  }
  
  process.exit(1);
}
}