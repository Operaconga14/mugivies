import app from "./app.js";
import { database, pool } from "./db/prisma.js";

const PORT = Number(process.env.PORT ?? 4000)

async function openPool() {
    await Promise.all([
        database.$queryRaw`SELECT 1`,
        database.$queryRaw`SELECT 1`,
    ])

    // Log Coonnection Details
    console.log(`DB [METRICS]: Opened: ${pool.totalCount} || Idle: ${pool.idleCount} || Waiting: ${pool.waitingCount} || Expired: ${pool.expiredCount}`)
}

// listen to Port
app.listen(PORT, () => {
    console.log(`Server listening to PORT: http://localhost:${PORT}`)
})

openPool()