import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { News, ApiResponse } from '@/types/database';

// GET /api/news/:id - Fetch a single news item
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const news = await query<News[]>('SELECT * FROM news WHERE id = ?', [id]);

        if (news.length === 0) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'News item not found',
            };
            return NextResponse.json(response, { status: 404 });
        }

        const response: ApiResponse<News> = {
            success: true,
            data: news[0],
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching news:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch news item',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// PUT /api/news/:id - Update a news item
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { newspaper, date, title_hi, title_en, description_hi, description_en, image_url } = body;

        const result = await query(
            `UPDATE news 
       SET newspaper = ?, date = ?, title_hi = ?, title_en = ?, 
           description_hi = ?, description_en = ?, image_url = ?
       WHERE id = ?`,
            [newspaper, date, title_hi, title_en, description_hi, description_en, image_url, id]
        );

        const response: ApiResponse<any> = {
            success: true,
            message: 'News item updated successfully',
            data: result,
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error updating news:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to update news item',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// DELETE /api/news/:id - Delete a news item
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await query('DELETE FROM news WHERE id = ?', [id]);

        const response: ApiResponse<null> = {
            success: true,
            message: 'News item deleted successfully',
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error deleting news:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to delete news item',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
