import { query } from './lib/db';

async function testNewsTable() {
    try {
        console.log('Testing news table...');

        // Check if table exists
        const tables = await query<any[]>('SHOW TABLES LIKE "news"');
        console.log('Tables found:', tables);

        if (tables.length === 0) {
            console.log('❌ News table does not exist!');
            return;
        }

        // Check table structure
        const structure = await query<any[]>('DESCRIBE news');
        console.log('Table structure:', structure);

        // Try to fetch news
        const news = await query<any[]>('SELECT * FROM news');
        console.log('News items:', news);

        console.log('✅ News table test completed');
    } catch (error) {
        console.error('❌ Error testing news table:', error);
    }
}

testNewsTable();
