import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { News, ApiResponse } from '@/types/database';

// GET /api/news - Fetch all news items
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const limit = parseInt(searchParams.get('limit') || '10');
        const offset = parseInt(searchParams.get('offset') || '0');

        const news = await query<News[]>(
            `SELECT * FROM news ORDER BY date DESC, created_at DESC LIMIT ${limit} OFFSET ${offset}`
        );

        // Get total count
        const countResult = await query<any[]>('SELECT COUNT(*) as total FROM news');
        const total = countResult[0].total;

        const response: ApiResponse<{ items: News[]; total: number }> = {
            success: true,
            data: {
                items: news,
                total,
            },
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching news:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch news',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// POST /api/news - Create a new news item
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { newspaper, date, title_hi, title_en, description_hi, description_en, image_url } = body;

        // Validate required fields
        if (!newspaper || !date || !title_hi || !title_en || !description_hi || !description_en) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Missing required fields',
            };
            return NextResponse.json(response, { status: 400 });
        }

        const result = await query(
            `INSERT INTO news (newspaper, date, title_hi, title_en, description_hi, description_en, image_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [newspaper, date, title_hi, title_en, description_hi, description_en, image_url || null]
        );

        const response: ApiResponse<any> = {
            success: true,
            message: 'News item created successfully',
            data: result,
        };

        return NextResponse.json(response, { status: 201 });
    } catch (error) {
        console.error('Error creating news:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to create news item',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
