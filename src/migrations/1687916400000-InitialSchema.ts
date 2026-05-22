import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1687916400000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
      CREATE TABLE "users" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "email" varchar(255) NOT NULL UNIQUE,
        "password_hash" text NOT NULL,
        "first_name" varchar(100),
        "last_name" varchar(100),
        "is_active" boolean DEFAULT true,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now()
      );

      CREATE TABLE "wallets" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "name" varchar(100) NOT NULL,
        "wallet_type" varchar(50) NOT NULL,
        "currency" varchar(10) DEFAULT 'PHP',
        "current_balance" numeric(15,2) DEFAULT 0,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now()
      );

      CREATE TABLE "categories" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "name" varchar(100) NOT NULL,
        "category_type" varchar(20) NOT NULL,
        "created_at" timestamp DEFAULT now(),
        UNIQUE ("user_id", "name", "category_type")
      );

      CREATE TABLE "transactions" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "wallet_id" uuid NOT NULL REFERENCES "wallets"("id") ON DELETE CASCADE,
        "category_id" uuid REFERENCES "categories"("id"),
        "transaction_type" varchar(20) NOT NULL,
        "amount" numeric(15,2) NOT NULL CHECK (amount >= 0),
        "description" text,
        "transaction_date" timestamp NOT NULL DEFAULT now(),
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now()
      );

      CREATE TABLE "wallet_transfers" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "from_wallet_id" uuid NOT NULL REFERENCES "wallets"("id"),
        "to_wallet_id" uuid NOT NULL REFERENCES "wallets"("id"),
        "amount" numeric(15,2) NOT NULL CHECK (amount > 0),
        "note" text,
        "transfer_date" timestamp DEFAULT now(),
        "created_at" timestamp DEFAULT now()
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS "wallet_transfers";
      DROP TABLE IF EXISTS "transactions";
      DROP TABLE IF EXISTS "categories";
      DROP TABLE IF EXISTS "wallets";
      DROP TABLE IF EXISTS "users";
    `);
  }
}
