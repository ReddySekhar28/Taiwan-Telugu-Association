# Taiwan Telugu Association (TTA) Website

A bilingual English/Telugu community website built with React, Vite, Tailwind CSS v4, PHP REST endpoints and MySQL.

## Project structure

- `frontend/` — React public website and committee dashboard
- `backend/` — PHP 8 REST endpoints
- `database/schema.sql` — MySQL database schema
- `backend/.env.example` — environment variable template

## Requirements

- Node.js 20.19+ or 22.12+
- PHP 8.0+ with PDO MySQL and Fileinfo extensions
- MySQL 8+ or compatible MariaDB
- XAMPP is suitable for local development

## 1. Database setup

1. Start Apache and MySQL from XAMPP.
2. Open `http://localhost/phpmyadmin`.
3. Import `database/schema.sql`.
4. Generate an administrator password hash:

```powershell
php -r "echo password_hash('Choose-A-Strong-Password', PASSWORD_DEFAULT), PHP_EOL;"
```

5. In phpMyAdmin, select `tta_db`, open SQL, and insert the administrator. Replace the sample email and hash:

```sql
INSERT INTO admins (username, email, password_hash, role)
VALUES ('TTA Admin', 'admin@example.com', '$2y$10$PASTE_GENERATED_HASH_HERE', 'admin');
```

## 2. Configure and start the PHP API

From PowerShell, in the project root:

```powershell
$env:TTA_DB_HOST = "127.0.0.1"
$env:TTA_DB_NAME = "tta_db"
$env:TTA_DB_USER = "root"
$env:TTA_DB_PASS = ""
$env:TTA_ADMIN_SECRET = "replace-this-with-a-long-random-secret-at-least-32-characters"
$env:TTA_ALLOWED_ORIGINS = "http://localhost:5173,http://127.0.0.1:5173,https://dev.taiwantelugu.com"
php -S localhost:8000
```

Keep this terminal open. For XAMPP deployments, configure the same variables in the PHP/Apache environment. Do not commit real secrets.

## 3. Start the React frontend

Open a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173`.

The frontend uses `http://localhost:8000/backend` locally. Set `VITE_API_BASE` in `frontend/.env.local` only if your API runs at another address.

## 4. Initial verification

- API: `http://localhost:8000/backend/events.php` should return `{"events":[]}` when the database is empty.
- Frontend: `http://localhost:5173`
- Committee login: use the admin email/password inserted in step 1.

## Security notes before production

- Use a dedicated least-privilege MySQL account, not `root`.
- Set a unique `TTA_ADMIN_SECRET` of at least 32 random characters.
- Set `TTA_ALLOWED_ORIGINS` to the exact production origin(s).
- Keep `backend/uploads/` non-executable; the included `.htaccess` blocks PHP-family files.
- Serve the production site over HTTPS.
- Configure upload limits and backups at the hosting provider.
- Never publish `.env.local`, database credentials, password hashes or admin secrets.

## Current implementation scope

The public site loads events, gallery photos and announcements from the PHP API and submits RSVP, membership and contact forms to the database. The visual interface has English/Telugu switching. Membership applications are stored as pending by default. Committee dashboard CRUD and records are included from the existing project and will be validated against the local database in the next integration pass.

No demo records are inserted into the production database.
