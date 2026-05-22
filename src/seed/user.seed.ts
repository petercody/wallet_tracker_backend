// src/seed/user.seed.ts
import * as bcrypt from 'bcrypt';

import { User } from '../entities/user.entity';

import { AppDataSource } from '../data-source';

async function run() {
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(User);

  const passwordHash = await bcrypt.hash('password', 10);

  const user = repo.create({
    email: 'peter_villarino@cody.inc',
    passwordHash,
    firstName: 'Peter Paul',
    lastName: 'Villarino',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  await repo.save(user);
  console.log('Seeded user:', user);
  await AppDataSource.destroy();
}

run().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});
