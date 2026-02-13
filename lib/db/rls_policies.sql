-- Enable RLS on tables
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Create Policy for tenants table
DROP POLICY IF EXISTS tenant_isolation_tenants ON tenants;
CREATE POLICY tenant_isolation_tenants ON tenants
    USING (id = current_setting('app.current_tenant_id', true));

-- Create Policy for tasks table
DROP POLICY IF EXISTS tenant_isolation_tasks ON tasks;
CREATE POLICY tenant_isolation_tasks ON tasks
    USING (tenant_id = current_setting('app.current_tenant_id', true));

-- Create Policy for activity_logs table
DROP POLICY IF EXISTS tenant_isolation_activity_logs ON activity_logs;
CREATE POLICY tenant_isolation_activity_logs ON activity_logs
    USING (tenant_id = current_setting('app.current_tenant_id', true));

-- Grant permissions to app_user (RLS enforced)
GRANT ALL ON tenants TO app_user;
GRANT ALL ON tasks TO app_user;
GRANT ALL ON activity_logs TO app_user;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO app_user;
