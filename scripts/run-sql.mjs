// Applies all numbered .sql files in scripts/ against Aurora PostgreSQL.
// Usage: node --env-file-if-exists=/vercel/share/.env.project scripts/run-sql.mjs
import { readFileSync, readdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import pg from "pg"
import { Signer } from "@aws-sdk/rds-signer"
import { awsCredentialsProvider } from "@vercel/functions/oidc"

const __dirname = dirname(fileURLToPath(import.meta.url))

const signer = new Signer({
  credentials: awsCredentialsProvider({
    roleArn: process.env.AWS_ROLE_ARN,
    clientConfig: { region: process.env.AWS_REGION },
  }),
  region: process.env.AWS_REGION,
  hostname: process.env.PGHOST,
  username: process.env.PGUSER || "postgres",
  port: 5432,
})

const client = new pg.Client({
  host: process.env.PGHOST,
  database: process.env.PGDATABASE || "postgres",
  port: 5432,
  user: process.env.PGUSER || "postgres",
  password: await signer.getAuthToken(),
  ssl: { rejectUnauthorized: false },
})

await client.connect()

const files = readdirSync(__dirname)
  .filter((f) => f.endsWith(".sql"))
  .sort()

for (const file of files) {
  const sql = readFileSync(join(__dirname, file), "utf8")
  process.stdout.write(`Applying ${file}... `)
  await client.query(sql)
  console.log("done")
}

await client.end()
console.log("All scripts applied.")
