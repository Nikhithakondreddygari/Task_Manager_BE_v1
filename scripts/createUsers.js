require('dotenv').config();
const bcrypt = require('bcrypt');

async function main() {
  const { sequelize, User } = require('../models');
  try {
    await sequelize.authenticate();
    console.log('DB connected');

    const users = [
      { email: 'alice@example.com', name: 'Alice', password: 'AlicePass1', roleId: 3, tenantId: 1 },
      { email: 'bob@example.com', name: 'Bob', password: 'BobPass1', roleId: 3, tenantId: 1 },
      { email: 'carol@example.com', name: 'Carol', password: 'CarolPass1', roleId: 2, tenantId: 1 }
    ];

    for (const u of users) {
      const exists = await User.findOne({ where: { email: u.email } });
      if (exists) {
        console.log('User exists:', u.email);
        continue;
      }
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(u.password, salt);
      const created = await User.create({ email: u.email, name: u.name, passwordHash: hash, roleId: u.roleId, tenantId: u.tenantId });
      console.log('Created user:', created.email);
    }

    const all = await User.findAll({ attributes: ['id','email','name','roleId','tenantId'] });
    console.log('All users:');
    console.table(all.map(a => a.get({ plain: true })));

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

main();
