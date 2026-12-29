import dotenv from 'dotenv';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { Pool } from 'pg'

dotenv.config({ path: '.env.local' });

const connString = new URL(process.env.DATABASE_URL!)
connString?.searchParams.delete('sslmode');

export const pool = new Pool({
    connectionString: connString.toString(),
    min: 2,
    max: 20,
    ssl: {
        rejectUnauthorized: false
    }
})

export const db = new PrismaClient({
    adapter: new PrismaPg(pool)
})


