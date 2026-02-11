export interface Book {
    id: number;
    title_hi: string;
    title_en: string;
    description_hi: string;
    description_en: string;
    image_url?: string;
    buy_link?: string;
    created_at: Date;
    updated_at: Date;
}

export interface News {
    id: number;
    newspaper: string;
    date: string;
    title_hi: string;
    title_en: string;
    description_hi: string;
    description_en: string;
    image_url?: string;
    created_at: Date;
    updated_at: Date;
}

export interface Honor {
    id: number;
    title_hi: string;
    title_en: string;
    desc_hi: string;
    desc_en: string;
    long_desc_hi: string;
    long_desc_en: string;
    date: string;
    image_url?: string;
    created_at: Date;
    updated_at: Date;
}

export interface LiteraryWork {
    id: number;
    category: string; // 'shayari', 'kavita', 'kahaniya', 'vichar', 'muktak', 'geet'
    title: string;
    content: string;
    author: string;
    language: 'hi' | 'en';
    created_at: Date;
    updated_at: Date;
}

export interface Category {
    id: number;
    slug: string;
    name_hi: string;
    name_en: string;
    description_hi: string;
    description_en: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}
