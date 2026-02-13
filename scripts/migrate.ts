import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import fs from "fs";
import path from "path";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const connectionString = process.env.DATABASE_URL || "postgres://postgres:password@localhost:5432/apex";
const sql = postgres(connectionString, { max: 1 });
const db = drizzle(sql);

async function main() {
    console.log("Running migrations...");
    await migrate(db, { migrationsFolder: "drizzle" });
    console.log("Migrations applied.");

    console.log("Applying RLS policies...");
    const rlsSql = fs.readFileSync(path.join(process.cwd(), "lib/db/rls_policies.sql"), "utf8");

    // Split by semicolon to run statements individually (simple parser)
    const statements = rlsSql.split(";").filter(s => s.trim().length > 0);

    for (const statement of statements) {
        await sql.unsafe(statement);
    }

    console.log("RLS policies applied.");
    await sql.end();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
