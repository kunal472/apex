import postgres from "postgres";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const connectionString = process.env.DATABASE_URL || "postgres://postgres:password@localhost:5432/apex";
const sql = postgres(connectionString);

async function init() {
    console.log("Initializing database roles...");
    try {
        await sql`CREATE ROLE app_user WITH LOGIN PASSWORD 'app_password'`;
        console.log("Role app_user created.");
    } catch (e: any) {
        if (e.code === '42710') {
            console.log("Role app_user already exists.");
        } else {
            throw e;
        }
    }

    await sql`GRANT CONNECT ON DATABASE apex TO app_user`;
    await sql`GRANT USAGE, CREATE ON SCHEMA public TO app_user`; // Needed for drizzle to see schema sometimes? No, app_user just reads/writes data.

    console.log("Initialization complete.");
    await sql.end();
}

init().catch((err) => {
    console.error(err);
    process.exit(1);
});
