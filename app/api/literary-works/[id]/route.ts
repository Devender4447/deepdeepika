import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { LiteraryWork, ApiResponse } from '@/types/database';

// GET /api/literary-works/:id - Fetch a single literary work
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const works = await query<LiteraryWork[]>('SELECT * FROM literary_works WHERE id = ?', [id]);

        if (works.length === 0) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Literary work not found',
            };
            return NextResponse.json(response, { status: 404 });
        }

        const response: ApiResponse<LiteraryWork> = {
            success: true,
            data: works[0],
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching literary work:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch literary work',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// PUT /api/literary-works/:id - Update a literary work
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { category, title, content, author, language } = body;

        const result = await query(
            `UPDATE literary_works 
       SET category = ?, title = ?, content = ?, author = ?, language = ?
       WHERE id = ?`,
            [category, title, content, author, language, id]
        );

        const response: ApiResponse<any> = {
            success: true,
            message: 'Literary work updated successfully',
            data: result,
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error updating literary work:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to update literary work',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// DELETE /api/literary-works/:id - Delete a literary work
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await query('DELETE FROM literary_works WHERE id = ?', [id]);

        const response: ApiResponse<null> = {
            success: true,
            message: 'Literary work deleted successfully',
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error deleting literary work:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to delete literary work',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
