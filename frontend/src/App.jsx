import React, { useEffect, useMemo, useState } from 'react';
import { LogOut, Plus, RefreshCw, Search, ShieldCheck, Trash2, UserPen } from 'lucide-react';
import { api, clearSession, getStoredUser, setSession } from './api/client';

const emptyEmployee = {
  employeeId: '',
  name: '',
  email: '',
  mobileNumber: '',
  departmentId: '',
  joiningDate: '',
  status: 'ACTIVE'
};

function LoginPage({ onLogin }) {
  const [credentials, setCredentials] = useState({ email: 'admin@example.com', password: 'Admin@123' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.login(credentials);
      setSession(response.data);
      onLogin(response.data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-shell">
      <section className="login-panel">
        <div className="brand-mark">
          <ShieldCheck size={28} />
        </div>
        <h1>Employee Management</h1>
        <p>Sign in to manage employee records.</p>

        <form onSubmit={submit} className="login-form">
          <label>
            Email
            <input
              type="email"
              value={credentials.email}
              onChange={(event) => setCredentials({ ...credentials, email: event.target.value })}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={credentials.password}
              onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
              required
            />
          </label>
          {error && <div className="alert">{error}</div>}
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </section>
    </main>
  );
}

function EmployeeForm({ departments, selectedEmployee, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(emptyEmployee);

  useEffect(() => {
    if (selectedEmployee) {
      setForm({
        employeeId: selectedEmployee.employeeId,
        name: selectedEmployee.name,
        email: selectedEmployee.email,
        mobileNumber: selectedEmployee.mobileNumber,
        departmentId: String(selectedEmployee.departmentId),
        joiningDate: selectedEmployee.joiningDate,
        status: selectedEmployee.status
      });
    } else {
      setForm(emptyEmployee);
    }
  }, [selectedEmployee]);

  const change = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, departmentId: Number(form.departmentId) });
  };

  return (
    <form className="employee-form" onSubmit={submit}>
      <div className="form-title">
        <h2>{selectedEmployee ? 'Edit Employee' : 'Add Employee'}</h2>
        {selectedEmployee && (
          <button type="button" className="ghost-button" onClick={onCancel}>
            Clear
          </button>
        )}
      </div>

      <div className="form-grid">
        <label>
          Employee ID
          <input value={form.employeeId} onChange={(event) => change('employeeId', event.target.value)} required />
        </label>
        <label>
          Name
          <input value={form.name} onChange={(event) => change('name', event.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={form.email} onChange={(event) => change('email', event.target.value)} required />
        </label>
        <label>
          Mobile Number
          <input
            value={form.mobileNumber}
            onChange={(event) => change('mobileNumber', event.target.value)}
            pattern="[6-9][0-9]{9}"
            required
          />
        </label>
        <label>
          Department
          <select value={form.departmentId} onChange={(event) => change('departmentId', event.target.value)} required>
            <option value="">Select department</option>
            {departments.map((department) => (
              <option value={department.id} key={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Joining Date
          <input
            type="date"
            value={form.joiningDate}
            onChange={(event) => change('joiningDate', event.target.value)}
            required
          />
        </label>
        <label>
          Status
          <select value={form.status} onChange={(event) => change('status', event.target.value)}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </label>
      </div>

      <button type="submit" className="primary-button" disabled={saving}>
        <Plus size={18} />
        {saving ? 'Saving...' : selectedEmployee ? 'Update Employee' : 'Add Employee'}
      </button>
    </form>
  );
}

function Dashboard({ user, onLogout }) {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [filters, setFilters] = useState({ search: '', status: '', departmentId: '', page: 1, limit: 10 });
  const [meta, setMeta] = useState({ total: 0, totalPages: 1, page: 1 });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const departmentMap = useMemo(
    () => Object.fromEntries(departments.map((department) => [department.id, department.name])),
    [departments]
  );

  const loadEmployees = async (nextFilters = filters) => {
    setLoading(true);
    setError('');

    try {
      const cleanFilters = Object.fromEntries(Object.entries(nextFilters).filter(([, value]) => value !== ''));
      const response = await api.getEmployees(cleanFilters);
      setEmployees(response.data);
      setMeta(response.meta);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadDepartments = async () => {
    const response = await api.getDepartments();
    setDepartments(response.data);
  };

  useEffect(() => {
    loadDepartments().catch((err) => setError(err.message));
    loadEmployees();
  }, []);

  const updateFilters = (field, value) => {
    const nextFilters = { ...filters, [field]: value, page: 1 };
    setFilters(nextFilters);
    loadEmployees(nextFilters);
  };

  const saveEmployee = async (employee) => {
    setSaving(true);
    setError('');
    setMessage('');

    try {
      if (selectedEmployee) {
        await api.updateEmployee(selectedEmployee.id, employee);
        setMessage('Employee updated successfully');
      } else {
        await api.createEmployee(employee);
        setMessage('Employee created successfully');
      }

      setSelectedEmployee(null);
      await loadEmployees();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const removeEmployee = async (employee) => {
    const confirmed = window.confirm(`Delete ${employee.name}?`);

    if (!confirmed) return;

    try {
      await api.deleteEmployee(employee.id);
      setMessage('Employee deleted successfully');
      await loadEmployees();
    } catch (err) {
      setError(err.message);
    }
  };

  const logout = () => {
    clearSession();
    onLogout();
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <h1>Employees</h1>
          <p>Manage employee records, departments, and status.</p>
        </div>
        <div className="user-actions">
          <span>{user?.name || 'Admin'}</span>
          <button type="button" className="icon-button" onClick={logout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <section className="workspace">
        <EmployeeForm
          departments={departments}
          selectedEmployee={selectedEmployee}
          onSubmit={saveEmployee}
          onCancel={() => setSelectedEmployee(null)}
          saving={saving}
        />

        <section className="employee-list">
          <div className="list-header">
            <div>
              <h2>Employee Directory</h2>
              <span>{meta.total || 0} records</span>
            </div>
            <button type="button" className="icon-button" onClick={() => loadEmployees()} title="Refresh">
              <RefreshCw size={18} />
            </button>
          </div>

          <div className="filters">
            <label className="search-field">
              <Search size={18} />
              <input
                placeholder="Search by name, ID, email, mobile"
                value={filters.search}
                onChange={(event) => updateFilters('search', event.target.value)}
              />
            </label>
            <select value={filters.status} onChange={(event) => updateFilters('status', event.target.value)}>
              <option value="">All status</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
            <select
              value={filters.departmentId}
              onChange={(event) => updateFilters('departmentId', event.target.value)}
            >
              <option value="">All departments</option>
              {departments.map((department) => (
                <option value={department.id} key={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
          </div>

          {message && <div className="success">{message}</div>}
          {error && <div className="alert">{error}</div>}

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Department</th>
                  <th>Joining Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.employeeId}</td>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.mobileNumber}</td>
                    <td>{employee.department?.name || departmentMap[employee.departmentId]}</td>
                    <td>{employee.joiningDate}</td>
                    <td>
                      <span className={`status ${employee.status.toLowerCase()}`}>{employee.status}</span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => setSelectedEmployee(employee)}
                          title="Edit employee"
                        >
                          <UserPen size={17} />
                        </button>
                        <button
                          type="button"
                          className="icon-button danger"
                          onClick={() => removeEmployee(employee)}
                          title="Delete employee"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!employees.length && (
                  <tr>
                    <td colSpan="8" className="empty-state">
                      {loading ? 'Loading employees...' : 'No employees found'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  );
}

export default function App() {
  const [user, setUser] = useState(getStoredUser());

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return <Dashboard user={user} onLogout={() => setUser(null)} />;
}
