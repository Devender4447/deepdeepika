import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Book, ApiResponse } from '@/types/database';

// GET /api/books - Fetch all books
export async function GET() {
    try {
        const books = await query<Book[]>('SELECT * FROM books ORDER BY created_at DESC');

        const response: ApiResponse<Book[]> = {
            success: true,
            data: books,
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching books:', error);

        const response: ApiResponse<Book[]> = {
            success: false,
            error: 'Failed to fetch books',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// POST /api/books - Create a new book
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { title_hi, title_en, description_hi, description_en, image_url, buy_link } = body;

        // Validate required fields
        if (!title_hi || !title_en || !description_hi || !description_en) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Missing required fields',
            };
            return NextResponse.json(response, { status: 400 });
        }

        const result = await query(
            `INSERT INTO books (title_hi, title_en, description_hi, description_en, image_url, buy_link) 
       VALUES (?, ?, ?, ?, ?, ?)`,
            [title_hi, title_en, description_hi, description_en, image_url || null, buy_link || null]
        );

        const response: ApiResponse<any> = {
            success: true,
            message: 'Book created successfully',
            data: result,
        };

        return NextResponse.json(response, { status: 201 });
    } catch (error) {
        console.error('Error creating book:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to create book',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
