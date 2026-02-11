import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Honor, ApiResponse } from '@/types/database';

// GET /api/honors/:id - Fetch a single honor
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const honors = await query<Honor[]>('SELECT * FROM honors WHERE id = ?', [id]);

        if (honors.length === 0) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Honor not found',
            };
            return NextResponse.json(response, { status: 404 });
        }

        const response: ApiResponse<Honor> = {
            success: true,
            data: honors[0],
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching honor:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch honor',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// PUT /api/honors/:id - Update an honor
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { title_hi, title_en, desc_hi, desc_en, long_desc_hi, long_desc_en, date, image_url } = body;

        const result = await query(
            `UPDATE honors 
       SET title_hi = ?, title_en = ?, desc_hi = ?, desc_en = ?, 
           long_desc_hi = ?, long_desc_en = ?, date = ?, image_url = ?
       WHERE id = ?`,
            [title_hi, title_en, desc_hi, desc_en, long_desc_hi, long_desc_en, date, image_url, id]
        );

        const response: ApiResponse<any> = {
            success: true,
            message: 'Honor updated successfully',
            data: result,
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error updating honor:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to update honor',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// DELETE /api/honors/:id - Delete an honor
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await query('DELETE FROM honors WHERE id = ?', [id]);

        const response: ApiResponse<null> = {
            success: true,
            message: 'Honor deleted successfully',
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error deleting honor:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to delete honor',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
