import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI!;

async function debug() {
  console.log('URI:', uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));
  
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
  });

  try {
    console.log('Attempting connection...');
    await client.connect();
    console.log('✅ Connected successfully!');
    
    // List databases to confirm access
    const databases = await client.db().admin().listDatabases();
    console.log('Databases:', databases.databases.map(d => d.name));
    
    await client.close();
  } catch (err: any) {
    console.error('❌ Connection failed');
    console.error('Error name:', err.name);
    console.error('Error message:', err.message);
    
    // Check for specific error details
    if (err.topology?.s?.description?.servers) {
      const servers = err.topology.s.description.servers;
      servers.forEach((server: any, address: string) => {
        console.error(`\nServer: ${address}`);
        console.error('  Type:', server.type);
        console.error('  Error:', server.error?.message || 'No specific error');
      });
    }
  }
}

debug();