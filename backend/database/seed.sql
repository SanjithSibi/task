USE employee_management;

INSERT IGNORE INTO departments (id, name, description) VALUES
  (1, 'Engineering', 'Product engineering and delivery'),
  (2, 'Human Resources', 'People operations'),
  (3, 'Finance', 'Accounts and payroll'),
  (4, 'Sales', 'Business development and sales');

-- Password for this user is: Admin@123
-- Hash generated with bcrypt.
INSERT IGNORE INTO users (name, email, password_hash, role, is_active) VALUES
  ('Admin User', 'admin@example.com', '$2a$12$HQJKvkyQFIpuGewJmxXrfupmPsTdlIhOE2qqFvI.RQ65x/.AfN6Oq', 'ADMIN', 1);

INSERT IGNORE INTO employees (employee_id, name, email, mobile_number, department_id, joining_date, status) VALUES
  ('EMP001', 'Aarav Sharma', 'aarav.sharma@example.com', '9876543210', 1, '2024-04-15', 'ACTIVE'),
  ('EMP002', 'Neha Verma', 'neha.verma@example.com', '9123456789', 2, '2023-11-01', 'ACTIVE');
