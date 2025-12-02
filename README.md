# Multi-Tenant Task Manager - Backend (Scaffold)

This repository is a scaffold for a multi-tenant task management backend using Node.js, Express, MySQL and Sequelize. It includes JWT authentication and a 2FA email OTP flow.

Environment: see `.env` (already provided).

Quick start:

1. Install dependencies:

```powershell
npm install
```

2. Create the database and run SQL migrations (manual):

```powershell
mysql -u root < migrations/001_create_tables.sql
mysql -u root < seeders/001_roles_and_tenant.sql
```

3. Optionally create a sample user (hash a password using bcrypt) or insert directly into `users` table.

4. Run the server:

```powershell
npm run dev
```

Endpoints:
- `POST /api/auth/login` -> { email, password } -> sends OTP
- `POST /api/auth/verify-otp` -> { userId, otp } -> returns access & refresh tokens
- See `swagger.yaml` for basic docs at `/api-docs`

Notes:
- OTPs are stored hashed in `otp_codes` table.
- For production, secure `.env` secrets and use proper token revocation storage.
