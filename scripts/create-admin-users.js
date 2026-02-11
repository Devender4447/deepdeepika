const bcrypt = require('bcryptjs');

async function createAdminUsers() {
    // Create password hashes
    const password1 = 'admin123';
    const password2 = 'kuldeep2024';

    const hash1 = await bcrypt.hash(password1, 10);
    const hash2 = await bcrypt.hash(password2, 10);

    console.log('=== Admin User Credentials ===\n');

    console.log('User 1:');
    console.log('  Username: admin');
    console.log('  Password:', password1);
    console.log('  Hash:', hash1);
    console.log('');

    console.log('User 2:');
    console.log('  Username: kuldeep');
    console.log('  Password:', password2);
    console.log('  Hash:', hash2);
    console.log('');

    console.log('=== SQL Commands ===\n');
    console.log('-- Delete existing admin users');
    console.log('DELETE FROM admin_users;');
    console.log('');
    console.log('-- Insert new admin users');
    console.log(`INSERT INTO admin_users (username, password, email) VALUES`);
    console.log(`('admin', '${hash1}', 'admin@kuldeep.com'),`);
    console.log(`('kuldeep', '${hash2}', 'kuldeep@kuldeep.com');`);
}

createAdminUsers();
