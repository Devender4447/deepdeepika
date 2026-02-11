const bcrypt = require('bcryptjs');

async function generateHash() {
    const password = 'admin123';
    const hash = await bcrypt.hash(password, 10);
    console.log('Password:', password);
    console.log('Hash:', hash);
    console.log('\nSQL to update admin password:');
    console.log(`UPDATE admin_users SET password = '${hash}' WHERE username = 'admin';`);
}

generateHash();
