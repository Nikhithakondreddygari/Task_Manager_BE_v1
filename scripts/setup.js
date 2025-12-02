require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

async function runSqlFile(connection, filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  const statements = sql.split(/;\s*\n/).map(s => s.trim()).filter(Boolean);
  for (const stmt of statements) {
    await connection.query(stmt);
  }
}

async function main() {
  const dbConfig = { host: process.env.DB_HOST || 'localhost', user: process.env.DB_USER || 'root', password: process.env.DB_PASS || '' };
  const conn = await mysql.createConnection(dbConfig);
  console.log('Connected to MySQL');

  // Run migrations
  const migrationsDir = path.join(__dirname, '..', 'migrations');
  const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith('.sql')).sort();
  for (const f of files) {
    console.log('Running', f);
    await runSqlFile(conn, path.join(migrationsDir, f));
  }

  // Run seeders
  const seedDir = path.join(__dirname, '..', 'seeders');
  const seedFiles = fs.readdirSync(seedDir).filter(f => f.endsWith('.sql')).sort();
  for (const f of seedFiles) {
    console.log('Seeding', f);
    await runSqlFile(conn, path.join(seedDir, f));
  }

  // Create admin user if not exists using models
  console.log('Creating sample admin user...');
  // require models after DB exists
  const { sequelize, User } = require(path.join(__dirname, '..', 'models'));
  await sequelize.authenticate();
  const existing = await User.findOne({ where: { email: 'admin@example.com' } });
  if (!existing) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('Password123', salt);
    await User.create({ email: 'admin@example.com', passwordHash: hash, name: 'Admin', roleId: 1, tenantId: 1 });
    console.log('Created admin@example.com with password Password123');
  } else {
    console.log('Admin user already exists');
  }

  await conn.end();
  console.log('Setup complete');
}

main().catch(err => { console.error(err); process.exit(1); });
