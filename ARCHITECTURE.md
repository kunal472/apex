# Apex System Architecture

## Overview
Apex is a multi-tenant SaaS platform built with Next.js 16, PostgreSQL, and Clerk Authentication. It uses a "Shared Database, Shared Schema" architecture with strict Row-Level Security (RLS) to ensure data isolation.

## Core Components
### 1. Tenant Resolution (Middleware)
- **Mechanism**: Wildcard Subdomains (`*.apex.com` or `*.localhost`).
- **Flow**:
  1. User requests `tenant-a.apex.com`.
  2. Middleware intercepts request.
  3. Rewrites URL to `/tenants/tenant-a/...`.

### 2. Data Isolation (PostgreSQL RLS)
- **Strategy**: Single database, all tables contain `tenant_id`.
- **Security**: PostgreSQL Row-Level Security (RLS) policies enforce isolation at the database engine level.
- **Policies**:
  - `current_setting('app.current_tenant_id')` is set for every request (via transaction or session config).
  - Users (`app_user`) cannot bypass RLS.
  - Superusers (`postgres`) bypass RLS for maintenance/migrations.

### 3. Authentication & Authorization
- **Provider**: Clerk (Organizations).
- **Mapping**: Clerk `orgId` -> Database `tenant_id`.
- **Flow**:
  1. User logs in via Clerk.
  2. Clerk provides `orgId`.
  3. App uses `orgId` to identify tenant context.

### 4. Real-time Event Bus
- **Provider**: Pusher.
- **Channels**: Per-tenant channels (`tenant-[id]`).
- **Events**: Database writes trigger events to connected clients.

### 5. Super Admin Dashboard
- **Route**: `admin.localhost` -> `/app/admin`.
- **Security**: 
  - Restricted to specific admin users via Clerk metadata (TODO).
  - API endpoints bypass RLS using the `postgres` superuser role to view global data.
- **Capabilities**:
  - Provision new tenants (INSERT into `tenants`).
  - View cross-tenant statistics.

## Request Flow Diagram
```mermaid
sequenceDiagram
    participant User
    participant Middleware
    participant NextApp
    participant Clerk
    participant Database

    User->>Middleware: GET tenant-a.apex.com
    Middleware->>Middleware: Identify subdomain "tenant-a"
    Middleware->>NextApp: Rewrite to /tenants/tenant-a
    NextApp->>Clerk: Validate Session
    Clerk-->>NextApp: Session Valid (Org: tenant-a)
    NextApp->>Database: Query Data (set app.current_tenant_id = tenant-a)
    Database-->>NextApp: Return Filtered Data
    NextApp-->>User: Render Dashboard
```

## Security Posture
- **RLS-First**: We assume the application layer *might* fail, so the database acts as the final guardrail.
- **Strict Roles**: Application connects as `app_user` (No RLS Bypass). Migrations run as `postgres`.

## Deployment
- **Docker**: Containerized database and services for consistent dev/prod parity.
