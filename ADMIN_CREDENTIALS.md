# Admin Login Credentials

## Available Admin Accounts

### Account 1 (Primary Admin)
- **Username:** `admin`
- **Password:** `admin123`
- **Email:** admin@kuldeep.com

### Account 2 (Kuldeep)
- **Username:** `kuldeep`
- **Password:** `kuldeep2024`
- **Email:** kuldeep@kuldeep.com

## Login URL
http://localhost:3000/admin/login

## Instructions
1. Go to http://localhost:3000/admin/login
2. Enter one of the usernames and passwords above
3. Click "Login"
4. You will be redirected to the admin dashboard

## Notes
- Both accounts have full admin access
- You can use either account to login
- Passwords are securely hashed with bcrypt in the database
- If you need to reset passwords, run: `node scripts/seed-admin-users.js`
