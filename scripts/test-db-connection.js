const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function testConnection() {
    console.log('🔍 Testing MySQL database connection...\n');

    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        port: parseInt(process.env.DB_PORT || '3306'),
    };

    console.log('Configuration:');
    console.log(`  Host: ${config.host}`);
    console.log(`  User: ${config.user}`);
    console.log(`  Port: ${config.port}`);
    console.log(`  Password: ${config.password ? '***' : '(empty)'}\n`);

    try {
        // Test basic connection
        const connection = await mysql.createConnection(config);
        console.log('✅ Successfully connected to MySQL server!\n');

        // Check if database exists
        const dbName = process.env.DB_NAME || 'kuldeep_literary';
        const [databases] = await connection.query('SHOW DATABASES LIKE ?', [dbName]);

        if (databases.length > 0) {
            console.log(`✅ Database '${dbName}' exists!\n`);

            // Connect to the database
            await connection.query(`USE ${dbName}`);

            // Check tables
            const [tables] = await connection.query('SHOW TABLES');
            console.log(`📊 Tables in database (${tables.length}):`);
            tables.forEach((table) => {
                console.log(`   - ${Object.values(table)[0]}`);
            });

            if (tables.length === 0) {
                console.log('\n⚠️  No tables found. Run the init-db.sql script to create tables.');
            }
        } else {
            console.log(`⚠️  Database '${dbName}' does not exist.`);
            console.log(`\nTo create it, run:`);
            console.log(`  mysql -u ${config.user} -p < scripts/init-db.sql`);
        }

        await connection.end();
        console.log('\n✅ Connection test completed successfully!');
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
        console.error('\nTroubleshooting:');
        console.error('  1. Make sure MySQL is running');
        console.error('  2. Check your credentials in .env.local');
        console.error('  3. Verify the user has proper permissions');
        process.exit(1);
    }
}

testConnection();
