import app from "./app.js";
import { db, pool } from "./db/prisma.js";

const port = Number(process.env.PORT ?? 4000);

async function start() {
  await Promise.all([
    db.$queryRaw`SELECT 1`,
    db.$queryRaw`SELECT 1`,
  ])


  console.log('Open Pool connections: ', pool.totalCount)
  console.log('Idle Pool Connections: ', pool.idleCount)

}

app.listen(port, () => {
  console.log(`API server listening on port ${port}`);
});

start()
