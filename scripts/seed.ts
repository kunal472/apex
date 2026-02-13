import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { tenants, tasks } from "../lib/db/schema";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

// Use superuser connection to bypass RLS for seeding
const connectionString = process.env.DATABASE_URL || "postgres://postgres:password@localhost:5432/apex";
const client = postgres(connectionString);
const db = drizzle(client);

async function seed() {
    console.log("Seeding database...");

    // Clear existing data
    await db.delete(tasks);
    await db.delete(tenants);

    // Insert Tenants
    await db.insert(tenants).values([
        { id: "tenant_a", name: "Tenant A (Acme Corp)", plan: "pro" },
        { id: "tenant_b", name: "Tenant B (Globex)", plan: "free" },
    ]);

    // Insert Tasks
    await db.insert(tasks).values([
        { tenantId: "tenant_a", title: "Task for A 1", status: "todo" },
        { tenantId: "tenant_a", title: "Task for A 2", status: "in-progress" },
        { tenantId: "tenant_b", title: "Task for B 1", status: "done" },
    ]);

    console.log("Seeding complete.");
    await client.end();
}

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
