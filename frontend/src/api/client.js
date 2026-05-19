const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('employee_api_token');

export const setSession = (session) => {
  localStorage.setItem('employee_api_token', session.token);
  localStorage.setItem('employee_api_user', JSON.stringify(session.user));
};

export const clearSession = () => {
  localStorage.removeItem('employee_api_token');
  localStorage.removeItem('employee_api_user');
};

export const getStoredUser = () => {
  const raw = localStorage.getItem('employee_api_user');

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (err) {
    clearSession();
    return null;
  }
};

const request = async (path, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const token = getToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || 'Request failed');
  }

  return payload;
};

export const api = {
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),
  getDepartments: () => request('/employees/listDepartments'),
  getEmployees: (params) => request(`/employees/listEmployees?${new URLSearchParams(params).toString()}`),
  createEmployee: (employee) =>
    request('/employees/createEmployee', {
      method: 'POST',
      body: JSON.stringify(employee)
    }),
  updateEmployee: (id, employee) =>
    request(`/employees/updateEmployee/${id}`, {
      method: 'PUT',
      body: JSON.stringify(employee)
    }),
  deleteEmployee: (id) => request(`/employees/deleteEmployee/${id}`, { method: 'DELETE' })
};
