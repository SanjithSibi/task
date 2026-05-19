const { sequelize, User, Department, Employee } = require('./models');

const seed = async () => {
  await sequelize.authenticate();
  await sequelize.sync();

  const departments = await Department.bulkCreate(
    [
      { name: 'Engineering', description: 'Product engineering and delivery' },
      { name: 'Human Resources', description: 'People operations' },
      { name: 'Finance', description: 'Accounts and payroll' },
      { name: 'Sales', description: 'Business development and sales' }
    ],
    { ignoreDuplicates: true }
  );

  const engineering = await Department.findOne({ where: { name: 'Engineering' } });
  const hr = await Department.findOne({ where: { name: 'Human Resources' } });

  await User.findOrCreate({
    where: { email: 'admin@example.com' },
    defaults: {
      name: 'Admin User',
      email: 'admin@example.com',
      passwordHash: 'Admin@123',
      role: 'ADMIN',
      isActive: true
    }
  });

  await Employee.findOrCreate({
    where: { email: 'aarav.sharma@example.com' },
    defaults: {
      employeeId: 'EMP001',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@example.com',
      mobileNumber: '9876543210',
      departmentId: engineering.id,
      joiningDate: '2024-04-15',
      status: 'ACTIVE'
    }
  });

  await Employee.findOrCreate({
    where: { email: 'neha.verma@example.com' },
    defaults: {
      employeeId: 'EMP002',
      name: 'Neha Verma',
      email: 'neha.verma@example.com',
      mobileNumber: '9123456789',
      departmentId: hr.id,
      joiningDate: '2023-11-01',
      status: 'ACTIVE'
    }
  });

  console.log('Seed completed');
  console.log('Login: admin@example.com / Admin@123');
  console.log(`Departments available: ${departments.length || 'already seeded'}`);
  await sequelize.close();
};

seed().catch(async (err) => {
  console.error(err);
  await sequelize.close();
  process.exit(1);
});
