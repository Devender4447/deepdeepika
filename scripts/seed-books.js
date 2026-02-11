const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function seedBooks() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: parseInt(process.env.DB_PORT),
    });

    const books = [
        {
            title_hi: 'गुमनाम इश्क़',
            title_en: 'Gumnaam Ishq',
            description_hi: '"गुमनाम इश्क़" अनकही मोहब्बतों और सच्चे एहसासों की किताब है, जिसमें हमारी भी रचना शामिल हैं इश्क़ को महसूस करने वालों के दिल तक पहुँचने वाली रचनाएँ इसमें समाहित हैं',
            description_en: 'A book of untold love stories and true emotions',
            image_url: '/image/book1.png',
            buy_link: null
        },
        {
            title_hi: 'सफरनामा अल्फ़ाज़ों का',
            title_en: 'Safarnama Alfaazon Ka',
            description_hi: 'सफ़रनामा अल्फ़ाज़ों का शब्दों के सफ़र, एहसासों की गहराई और ज़िंदगी के अनुभवों को बयां करती एक भावनात्मक किताब है, जो दिल से संवाद करती है और सोच को नया आयाम देती है',
            description_en: 'A journey through words, emotions and life experiences',
            image_url: '/image/book2.png',
            buy_link: null
        }
    ];

    await connection.execute('DELETE FROM books');

    for (const book of books) {
        await connection.execute(
            'INSERT INTO books (title_hi, title_en, description_hi, description_en, image_url, buy_link) VALUES (?, ?, ?, ?, ?, ?)',
            [book.title_hi, book.title_en, book.description_hi, book.description_en, book.image_url, book.buy_link]
        );
    }

    console.log('✅ Books seeded successfully!');
    const [result] = await connection.execute('SELECT * FROM books');
    console.table(result);
    await connection.end();
}

seedBooks().catch(console.error);
