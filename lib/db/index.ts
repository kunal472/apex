import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL || "postgres://postgres:password@localhost:5432/apex";
const client = postgres(connectionString);
export const db = drizzle(client, { schema });

// Separate connection for app_user (RLS enforced)
const appConnectionString = process.env.DATABASE_URL_APP || "postgres://app_user:app_password@localhost:5432/apex";
const appClient = postgres(appConnectionString);
export const dbApp = drizzle(appClient, { schema });
