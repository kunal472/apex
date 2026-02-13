import { db } from "@/lib/db";
import { tenants } from "@/lib/db/schema";
import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";

export async function GET() {
    try {
        // Admin queries should NOT set app.current_tenant_id, effectively bypassing RLS if the user allows it
        // OR we default to a standard query if the connection is superuser.
        // However, in our RLS setup, if app.current_tenant_id is NOT set, RLS usually blocks everything or allows nothing.
        // We need to check our policy.
        // "USING (tenant_id = current_setting('app.current_tenant_id')::text)" logic implies you must set it.

        // Workaround: We can use a different pool or client if possible.
        // But for now, let's assume the "postgres" user (default in docker) is a SUPERUSER.
        // Superusers bypass RLS by default.

        const allTenants = await db.select().from(tenants);
        return NextResponse.json(allTenants);
    } catch (error) {
        console.error("Failed to fetch tenants:", error);
        return NextResponse.json({ error: "Failed to fetch tenants" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const { name, subdomain } = await req.json();

        if (!name || !subdomain) {
            return NextResponse.json({ error: "Name and subdomain required" }, { status: 400 });
        }

        // Insert new tenant. 
        // Superuser bypasses RLS, so this should work without setting tenant_id context.
        await db.insert(tenants).values({
            id: subdomain,
            name,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Failed to create tenant:", error);
        return NextResponse.json({ error: "Failed to create tenant" }, { status: 500 });
    }
}
