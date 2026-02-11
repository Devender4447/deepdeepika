import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { LiteraryWork, ApiResponse } from '@/types/database';

// GET /api/literary-works - Fetch literary works with filters
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const category = searchParams.get('category');
        const language = searchParams.get('language');
        const limit = parseInt(searchParams.get('limit') || '20');
        const offset = parseInt(searchParams.get('offset') || '0');

        let sql = 'SELECT * FROM literary_works WHERE 1=1';
        const params: any[] = [];

        if (category) {
            sql += ' AND category = ?';
            params.push(category);
        }

        if (language) {
            sql += ' AND language = ?';
            params.push(language);
        }

        sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
        params.push(limit, offset);

        const works = await query<LiteraryWork[]>(sql, params);

        // Get total count
        let countSql = 'SELECT COUNT(*) as total FROM literary_works WHERE 1=1';
        const countParams: any[] = [];

        if (category) {
            countSql += ' AND category = ?';
            countParams.push(category);
        }

        if (language) {
            countSql += ' AND language = ?';
            countParams.push(language);
        }

        const countResult = await query<any[]>(countSql, countParams);
        const total = countResult[0].total;

        const response: ApiResponse<{ items: LiteraryWork[]; total: number }> = {
            success: true,
            data: {
                items: works,
                total,
            },
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching literary works:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to fetch literary works',
        };

        return NextResponse.json(response, { status: 500 });
    }
}

// POST /api/literary-works - Create a new literary work
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { category, title, content, author, language } = body;

        // Validate required fields
        if (!category || !title || !content || !language) {
            const response: ApiResponse<null> = {
                success: false,
                error: 'Missing required fields',
            };
            return NextResponse.json(response, { status: 400 });
        }

        const result = await query(
            `INSERT INTO literary_works (category, title, content, author, language) 
       VALUES (?, ?, ?, ?, ?)`,
            [category, title, content, author || 'लेखक दीपदीपिका मोलावास', language]
        );

        const response: ApiResponse<any> = {
            success: true,
            message: 'Literary work created successfully',
            data: result,
        };

        return NextResponse.json(response, { status: 201 });
    } catch (error) {
        console.error('Error creating literary work:', error);

        const response: ApiResponse<null> = {
            success: false,
            error: 'Failed to create literary work',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
