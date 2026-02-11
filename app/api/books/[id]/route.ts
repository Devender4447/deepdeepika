import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Book, ApiResponse } from '@/types/database';

// GET /api/books/:id - Fetch a single book
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const books = await query<Book[]>('SELECT * FROM books WHERE id = ?', [id]);

        if (books.length === 0) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Book not found',
            };
            return NextResponse.json(response, { status: 404 });
        }

        const response: ApiResponse<Book> = {
            success: true,
            data: books[0],
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching book:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch book',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// PUT /api/books/:id - Update a book
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { title_hi, title_en, description_hi, description_en, image_url, buy_link } = body;

        const result = await query(
            `UPDATE books 
       SET title_hi = ?, title_en = ?, description_hi = ?, description_en = ?, 
           image_url = ?, buy_link = ?
       WHERE id = ?`,
            [title_hi, title_en, description_hi, description_en, image_url, buy_link, id]
        );

        const response: ApiResponse<any> = {
            success: true,
            message: 'Book updated successfully',
            data: result,
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error updating book:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to update book',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// DELETE /api/books/:id - Delete a book
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await query('DELETE FROM books WHERE id = ?', [id]);

        const response: ApiResponse<null> = {
            success: true,
            message: 'Book deleted successfully',
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error deleting book:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to delete book',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
