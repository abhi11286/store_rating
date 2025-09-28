const { execSync } = require('child_process');
const { config } = require('dotenv');
const path = require('path');

// Load environment variables
config({ path: path.resolve(__dirname, '../.env') });

const runCommand = (command) => {
  console.log(`Running: ${command}`);
  try {
    execSync(command, { stdio: 'inherit' });
  } catch (error) {
    console.error(`Error executing command: ${command}`);
    process.exit(1);
  }
};

const setupDatabase = () => {
  console.log('🚀 Setting up database...');
  
  // Install dependencies if not already installed
  console.log('\n📦 Installing dependencies...');
  runCommand('npm install');
  
  // Create database if it doesn't exist
  console.log('\n🛠️  Creating database...');
  const dbName = process.env.DB_NAME || 'store_rating_dev';
  try {
    runCommand(`psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = '${dbName}'" | grep -q 1 || psql -U postgres -c "CREATE DATABASE ${dbName}"`);
  } catch (error) {
    console.warn('⚠️  Could not create database automatically. Please create it manually or check your PostgreSQL connection.');
    console.warn(`Run: createdb -U postgres ${dbName}`);
  }
  
  // Run migrations
  console.log('\n🔄 Running migrations...');
  runCommand('npx sequelize-cli db:migrate');
  
  // Seed the database
  console.log('\n🌱 Seeding database...');
  runCommand('node src/seeders/initial-seed.js');
  
  console.log('\n✅ Database setup completed successfully!');
  console.log('\n🚀 Start the server with: npm run dev');
};

setupDatabase();
