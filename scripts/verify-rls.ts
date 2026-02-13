import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { tenants, tasks } from "../lib/db/schema";
import { eq, sql } from "drizzle-orm";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

// Use app_user connection (RLS ENFORCED)
const connectionString = process.env.DATABASE_URL_APP || "postgres://app_user:app_password@localhost:5432/apex";
const client = postgres(connectionString);
const db = drizzle(client);

async function verify() {
    console.log("--- Verifying RLS ---");

    // Simulate Tenant A
    console.log("\n[Test] simulating request for 'tenant_a'...");
    await client.unsafe(`SELECT set_config('app.current_tenant_id', 'tenant_a', false)`);

    const tasksA = await db.select().from(tasks);
    console.log(`[Result] Tasks visible to Tenant A: ${tasksA.length}`);
    tasksA.forEach(t => console.log(` - ${t.title} (${t.tenantId})`));

    if (tasksA.some(t => t.tenantId !== 'tenant_a')) {
        console.error("❌ FAILURE: Tenant A saw data from another tenant!");
    } else {
        console.log("✅ SUCCESS: Tenant A only sees their data.");
    }


    // Simulate Tenant B
    console.log("\n[Test] simulating request for 'tenant_b'...");
    await client.unsafe(`SELECT set_config('app.current_tenant_id', 'tenant_b', false)`);

    const tasksB = await db.select().from(tasks);
    console.log(`[Result] Tasks visible to Tenant B: ${tasksB.length}`);
    tasksB.forEach(t => console.log(` - ${t.title} (${t.tenantId})`));

    if (tasksB.some(t => t.tenantId !== 'tenant_b')) {
        console.error("❌ FAILURE: Tenant B saw data from another tenant!");
    } else {
        console.log("✅ SUCCESS: Tenant B only sees their data.");
    }

    // Simulate No Tenant (Should see nothing)
    console.log("\n[Test] simulating request with NO tenant set (or invalid)...");
    // Reset config (or set to empty)
    await client.unsafe(`SELECT set_config('app.current_tenant_id', '', false)`);

    // Note: If RLS policy is strict using current_setting('...', true), it might error if not set? 
    // our policy uses `current_setting(..., true)` which returns null if missing?
    // Actually in our RLS sql we used `current_setting('app.current_tenant_id', true)`.
    // If it returns null, `tenant_id = null` will be false (unless tenant_id is null, which it isn't).

    const tasksNone = await db.select().from(tasks);
    console.log(`[Result] Tasks visible with no tenant set: ${tasksNone.length}`);
    if (tasksNone.length === 0) {
        console.log("✅ SUCCESS: No data visible without tenant context.");
    } else {
        console.error("❌ FAILURE: Data leaked with no tenant context!");
    }

    await client.end();
}

verify().catch((err) => {
    console.error(err);
    process.exit(1);
});
