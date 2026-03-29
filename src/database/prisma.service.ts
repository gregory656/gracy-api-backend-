import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

/**
 * PrismaService
 *
 * Centralized, injectable Prisma Client for NestJS.
 *
 * Prisma config note:
 * - Prisma Client reads the datasource URL from `schema.prisma` (env("DATABASE_URL")).
 * - Prisma CLI reads env vars via prisma.config.ts (which imports "dotenv/config").
 * - NestJS runtime should have DATABASE_URL in the environment (commonly via a .env loader
 *   or by your process manager). For local dev, you can use the same .env file.
 *
 * Auth-ready assumptions:
 * - User.password will later store a bcrypt hash.
 * - When we add auth, we should not return the password field from APIs.
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly pool: Pool;

  constructor() {
    // Prisma 7 requires either a Driver Adapter or an Accelerate URL.
    // We use the official Postgres adapter backed by a pg Pool.
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error('DATABASE_URL is missing. Set it in gracy-api/.env');
    }

    const pool = new Pool({
      connectionString: databaseUrl,
    });

    const adapter = new PrismaPg(pool);
    super({ adapter });

    this.pool = pool;
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();

    // Ensure we also close the underlying pg pool.
    await this.pool.end();
  }
}
