import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const SECRET_KEY = new TextEncoder().encode(
    process.env.JWT_SECRET || 'your-secret-key-change-this-in-production'
);

export interface AdminUser {
    id: number;
    username: string;
    email?: string;
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
}

// Verify password
export async function verifyPassword(
    password: string,
    hashedPassword: string
): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

// Create JWT token
export async function createToken(user: AdminUser): Promise<string> {
    const token = await new SignJWT({
        id: user.id,
        username: user.username,
        email: user.email
    })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(SECRET_KEY);

    return token;
}

// Verify JWT token
export async function verifyToken(token: string): Promise<AdminUser | null> {
    try {
        const verified = await jwtVerify(token, SECRET_KEY);
        return verified.payload as unknown as AdminUser;
    } catch (error) {
        return null;
    }
}

// Get current session
export async function getSession(): Promise<AdminUser | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin-token')?.value;

    if (!token) {
        return null;
    }

    return verifyToken(token);
}

// Set session cookie
export async function setSession(token: string) {
    const cookieStore = await cookies();
    cookieStore.set('admin-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });
}

// Clear session cookie
export async function clearSession() {
    const cookieStore = await cookies();
    cookieStore.delete('admin-token');
}
