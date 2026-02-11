import mysql from 'mysql2/promise';

// Create a connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'kuldeep_literary',
    port: parseInt(process.env.DB_PORT || '3306'),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// Test the connection
export async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Database connected successfully');
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Database connection failed:', error);
        return false;
    }
}

// Execute a query
export async function query<T = any>(sql: string, params?: any[]): Promise<T> {
    try {
        const [results] = await pool.query(sql, params);
        return results as T;
    } catch (error) {
        console.error('Database query error:', error);
        throw error;
    }
}

// Get a connection from the pool
export async function getConnection() {
    return await pool.getConnection();
}

export default pool;
