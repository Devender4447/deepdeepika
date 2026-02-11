import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Honor, ApiResponse } from '@/types/database';

// GET /api/honors - Fetch all honors
export async function GET() {
    try {
        const honors = await query<Honor[]>('SELECT * FROM honors ORDER BY date DESC, created_at DESC');

        const response: ApiResponse<Honor[]> = {
            success: true,
            data: honors,
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching honors:', error);

        const response: ApiResponse<Honor[]> = {
            success: false,
            error: 'Failed to fetch honors',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// POST /api/honors - Create a new honor
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { title_hi, title_en, desc_hi, desc_en, long_desc_hi, long_desc_en, date, image_url } = body;

        // Validate required fields
        if (!title_hi || !title_en || !desc_hi || !desc_en || !long_desc_hi || !long_desc_en || !date) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Missing required fields',
            };
            return NextResponse.json(response, { status: 400 });
        }

        const result = await query(
            `INSERT INTO honors (title_hi, title_en, desc_hi, desc_en, long_desc_hi, long_desc_en, date, image_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [title_hi, title_en, desc_hi, desc_en, long_desc_hi, long_desc_en, date, image_url || null]
        );

        const response: ApiResponse<any> = {
            success: true,
            message: 'Honor created successfully',
            data: result,
        };

        return NextResponse.json(response, { status: 201 });
    } catch (error) {
        console.error('Error creating honor:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to create honor',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
