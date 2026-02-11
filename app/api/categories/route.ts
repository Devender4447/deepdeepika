import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Category, ApiResponse } from '@/types/database';

// GET /api/categories - Fetch all categories
export async function GET() {
    try {
        const categories = await query<Category[]>('SELECT * FROM categories ORDER BY id');

        const response: ApiResponse<Category[]> = {
            success: true,
            data: categories,
        };

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching categories:', error);

        const response: ApiResponse<Category[]> = {
            success: false,
            error: 'Failed to fetch categories',
        };

        return NextResponse.json(response, { status: 500 });
    }
}
