-- Create the app_user role with no login by default (security best practice, but we might need login for local dev)
-- For simplicity in this demo, we allow login.
CREATE ROLE app_user WITH LOGIN PASSWORD 'app_password';

-- Grant connection to the database
GRANT CONNECT ON DATABASE apex TO app_user;

-- We will grant table permissions in the migration or after schema creation
