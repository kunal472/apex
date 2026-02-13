import { pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const tenants = pgTable("tenants", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    plan: text("plan").default("free"),
    createdAt: timestamp("created_at").defaultNow(),
});

export const tasks = pgTable("tasks", {
    id: uuid("id").defaultRandom().primaryKey(),
    tenantId: text("tenant_id").notNull().references(() => tenants.id),
    title: text("title").notNull(),
    status: text("status").default("todo"),
    createdAt: timestamp("created_at").defaultNow(),
});

export const activityLogs = pgTable("activity_logs", {
    id: uuid("id").defaultRandom().primaryKey(),
    tenantId: text("tenant_id").notNull().references(() => tenants.id),
    action: text("action").notNull(),
    details: text("details"),
    createdAt: timestamp("created_at").defaultNow(),
});
