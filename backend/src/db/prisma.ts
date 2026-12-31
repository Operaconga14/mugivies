import dotenv from 'dotenv';
import { PrismaClient } from '../generated/prisma/client.js';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

dotenv.config({ path: '.env' });

const connString = new URL(process.env.DATABASE_URL!);
connString.searchParams.delete('ssslmode');

export const pool = new Pool({
    connectionString: connString.toString(),
    min: 2,
    max: 20,
    ssl: {
        rejectUnauthorized: false
    }
});

export const database = new PrismaClient({
    adapter: new PrismaPg(pool)
})