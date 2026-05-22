import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export const typeOrmConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get<string>('POSTGRES_HOST') || 'db',
  port: configService.get<number>('POSTGRES_PORT') || 5432,
  username: configService.get<string>('POSTGRES_USER') || 'postgres',
  password: configService.get<string>('POSTGRES_PASSWORD') || 'postgres',
  database: configService.get<string>('POSTGRES_DB') || 'wallet',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: true, // set false in prod
});
