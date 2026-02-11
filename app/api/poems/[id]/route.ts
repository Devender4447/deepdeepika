import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const items = await query(`SELECT * FROM literary_works WHERE id = ?`, [params.id])
        if (!items || (items as any[]).length === 0) {
            return NextResponse.json({ success: false, error: "Not found" }, { status: 404 })
        }
        return NextResponse.json({ success: true, data: (items as any[])[0] })
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        const body = await request.json()
        const { title, content, author, language } = body
        await query(
            `UPDATE literary_works SET title = ?, content = ?, author = ?, language = ? WHERE id = ?`,
            [title, content, author, language, params.id]
        )
        return NextResponse.json({ success: true })
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    try {
        await query(`DELETE FROM literary_works WHERE id = ?`, [params.id])
        return NextResponse.json({ success: true })
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
