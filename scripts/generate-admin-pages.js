#!/usr/bin/env node

// Script to generate all remaining admin pages for literary works
// This creates list, new, and edit pages for stories, songs, thoughts, and muktak

const fs = require('fs');
const path = require('path');

const categories = [
    { name: 'stories', label: 'कहानियाँ (Stories)', singular: 'Story', singularHindi: 'कहानी' },
    { name: 'songs', label: 'गीत (Songs)', singular: 'Song', singularHindi: 'गीत' },
    { name: 'thoughts', label: 'अनमोल विचार (Thoughts)', singular: 'Thought', singularHindi: 'विचार' },
    { name: 'muktak', label: 'मुक्तक (Muktak)', singular: 'Muktak', singularHindi: 'मुक्तक' }
];

const listPageTemplate = (cat) => `"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa"
import toast from "react-hot-toast"

export default function ${cat.singular}Management() {
    const [items, setItems] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => { fetchItems() }, [])

    const fetchItems = async () => {
        try {
            const res = await fetch("/api/${cat.name}?limit=100")
            const data = await res.json()
            if (data.success) setItems(data.data || [])
            setLoading(false)
        } catch (e) { setLoading(false) }
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Delete this ${cat.singularHindi}?")) return
        try {
            const res = await fetch(\`/api/${cat.name}/\${id}\`, { method: "DELETE" })
            if ((await res.json()).success) { toast.success("Deleted"); fetchItems() }
        } catch (e) { toast.error("Error") }
    }

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">${cat.label}</h1>
                <Link href="/admin/${cat.name}/new"><button className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"><FaPlus /> Add ${cat.singular}</button></Link>
            </div>
            {items.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border p-12 text-center"><h3 className="text-xl font-semibold mb-2">No ${cat.name} yet</h3><Link href="/admin/${cat.name}/new"><button className="bg-orange-500 text-white px-6 py-3 rounded-lg mt-4">Add First ${cat.singular}</button></Link></div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden"><table className="w-full"><thead className="bg-gray-50 border-b"><tr><th className="px-6 py-3 text-left text-xs font-semibold uppercase">Title</th><th className="px-6 py-3 text-left text-xs font-semibold uppercase">Author</th><th className="px-6 py-3 text-left text-xs font-semibold uppercase">Language</th><th className="px-6 py-3 text-right text-xs font-semibold uppercase">Actions</th></tr></thead><tbody className="divide-y">{items.map((item) => (<tr key={item.id} className="hover:bg-gray-50"><td className="px-6 py-4"><div className="font-medium">{item.title}</div></td><td className="px-6 py-4">{item.author}</td><td className="px-6 py-4">{item.language === 'hi' ? 'Hindi' : 'English'}</td><td className="px-6 py-4 text-right"><div className="flex items-center justify-end gap-2"><Link href={\`/admin/${cat.name}/\${item.id}/edit\`}><button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><FaEdit /></button></Link><button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><FaTrash /></button></div></td></tr>))}</tbody></table></div>
            )}
        </div>
    )
}
`;

const newPageTemplate = (cat) => `"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

export default function New${cat.singular}() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({ title: "", content: "", author: "लेखक दीपदीपिका मोलावास", language: "hi" })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await fetch("/api/${cat.name}", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) })
            const data = await res.json()
            if (data.success) { toast.success("Added!"); router.push("/admin/${cat.name}") }
            else toast.error(data.error || "Failed")
        } catch (error) { toast.error("Error") }
        finally { setLoading(false) }
    }

    return (
        <div className="max-w-4xl"><h1 className="text-3xl font-bold mb-6">Add New ${cat.singular}</h1><form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-6 space-y-6"><div><label className="block text-sm font-semibold mb-2">Title *</label><input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="Enter title" /></div><div><label className="block text-sm font-semibold mb-2">Content *</label><textarea required value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" rows={10} placeholder="Enter content" /></div><div><label className="block text-sm font-semibold mb-2">Author</label><input type="text" value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" /></div><div><label className="block text-sm font-semibold mb-2">Language</label><select value={formData.language} onChange={(e) => setFormData({ ...formData, language: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"><option value="hi">Hindi</option><option value="en">English</option></select></div><div className="flex gap-4"><button type="submit" disabled={loading} className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 disabled:opacity-50">{loading ? "Saving..." : "Save"}</button><button type="button" onClick={() => router.back()} className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300">Cancel</button></div></form></div>
    )
}
`;

const editPageTemplate = (cat) => `"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

export default function Edit${cat.singular}({ params }: { params: { id: string } }) {
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState({ title: "", content: "", author: "", language: "hi" })

    useEffect(() => { fetchItem() }, [])

    const fetchItem = async () => {
        try {
            const res = await fetch(\`/api/${cat.name}/\${params.id}\`)
            const data = await res.json()
            if (data.success) setFormData(data.data)
            setLoading(false)
        } catch (error) { toast.error("Error loading"); setLoading(false) }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            const res = await fetch(\`/api/${cat.name}/\${params.id}\`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) })
            const data = await res.json()
            if (data.success) { toast.success("Updated!"); router.push("/admin/${cat.name}") }
            else toast.error(data.error || "Failed")
        } catch (error) { toast.error("Error") }
        finally { setSaving(false) }
    }

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>

    return (
        <div className="max-w-4xl"><h1 className="text-3xl font-bold mb-6">Edit ${cat.singular}</h1><form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-6 space-y-6"><div><label className="block text-sm font-semibold mb-2">Title *</label><input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" /></div><div><label className="block text-sm font-semibold mb-2">Content *</label><textarea required value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" rows={10} /></div><div><label className="block text-sm font-semibold mb-2">Author</label><input type="text" value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent" /></div><div><label className="block text-sm font-semibold mb-2">Language</label><select value={formData.language} onChange={(e) => setFormData({ ...formData, language: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"><option value="hi">Hindi</option><option value="en">English</option></select></div><div className="flex gap-4"><button type="submit" disabled={saving} className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 disabled:opacity-50">{saving ? "Saving..." : "Update"}</button><button type="button" onClick={() => router.back()} className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300">Cancel</button></div></form></div>
    )
}
`;

// Generate all files
categories.forEach(cat => {
    const basePath = path.join(__dirname, 'app', 'admin', cat.name);

    // List page
    fs.writeFileSync(path.join(basePath, 'page.tsx'), listPageTemplate(cat));

    // New page
    fs.writeFileSync(path.join(basePath, 'new', 'page.tsx'), newPageTemplate(cat));

    // Edit page
    fs.writeFileSync(path.join(basePath, '[id]', 'edit', 'page.tsx'), editPageTemplate(cat));

    console.log(`✓ Created admin pages for ${cat.name}`);
});

console.log('\n✅ All admin pages created successfully!');
