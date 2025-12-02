USE `task_manager`;

INSERT INTO roles (name, description) VALUES
('admin', 'Administrator with full access'),
('manager', 'Project/Task manager'),
('employee', 'Regular employee');

INSERT INTO tenants (name, settings, createdAt, updatedAt) VALUES
('Sample Tenant', JSON_OBJECT('theme','default'), NOW(), NOW());

-- Create a sample admin user with password 'Password123' (hashed separately after running migration)
