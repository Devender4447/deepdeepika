const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

async function seedAdminUsers() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'kuldeep_literary',
        port: parseInt(process.env.DB_PORT || '3306'),
    });

    console.log('✅ Connected to database\n');

    // Create password hashes
    const adminHash = await bcrypt.hash('admin123', 10);
    const kuldeepHash = await bcrypt.hash('kuldeep2024', 10);

    // Clear existing admin users
    await connection.execute('DELETE FROM admin_users');
    console.log('🗑️  Cleared existing admin users\n');

    // Insert new admin users
    await connection.execute(
        'INSERT INTO admin_users (username, password, email) VALUES (?, ?, ?), (?, ?, ?)',
        ['admin', adminHash, 'admin@kuldeep.com', 'kuldeep', kuldeepHash, 'kuldeep@kuldeep.com']
    );

    console.log('✅ Admin users created successfully!\n');
    console.log('=== Login Credentials ===\n');
    console.log('User 1:');
    console.log('  Username: admin');
    console.log('  Password: admin123');
    console.log('  Email: admin@kuldeep.com\n');

    console.log('User 2:');
    console.log('  Username: kuldeep');
    console.log('  Password: kuldeep2024');
    console.log('  Email: kuldeep@kuldeep.com\n');

    // Verify
    const [users] = await connection.execute('SELECT id, username, email FROM admin_users');
    console.log('=== Verified Users in Database ===');
    console.table(users);

    await connection.end();
}

seedAdminUsers().catch(console.error);
