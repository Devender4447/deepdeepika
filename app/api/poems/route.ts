import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const limit = searchParams.get("limit") || "100"

        const poems = await query(
            `SELECT * FROM literary_works WHERE category = 'kavita' ORDER BY created_at DESC LIMIT ?`,
            [parseInt(limit)]
        )

        return NextResponse.json({
            success: true,
            data: poems
        })
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        )
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { title, content, author, language } = body

        if (!title || !content) {
            return NextResponse.json(
                { success: false, error: "Title and content are required" },
                { status: 400 }
            )
        }

        const result = await query(
            `INSERT INTO literary_works (category, title, content, author, language) VALUES ('kavita', ?, ?, ?, ?)`,
            [title, content, author || 'लेखक दीपदीपिका मोलावास', language || 'hi']
        )

        return NextResponse.json({
            success: true,
            data: { id: (result as any).insertId }
        })
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        )
    }
}
