// src/migrate.ts
import { AppDataSource } from './data-source';

async function runMigrations() {
  try {
    await AppDataSource.initialize();
    console.log('DataSource initialized');
    const pending = await AppDataSource.showMigrations();
    if (!pending) {
      console.log('No pending migrations');
    } else {
      await AppDataSource.runMigrations();
      console.log('Migrations executed');
    }
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  } finally {
    await AppDataSource.destroy();
  }
}

runMigrations();
