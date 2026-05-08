import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/profile', '/orders', '/wishlist', '/checkout'];
const adminRoutes = ['/admin'];
const authRoutes = ['/login', '/register', '/forgot-password'];

export default async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Security headers
    const response = NextResponse.next();
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    response.headers.set(
        'Permissions-Policy',
        'camera=(), microphone=(), geolocation=()'
    );

    const session = await getToken({ req: request, secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET });

    // Redirect authenticated users from auth pages
    if (authRoutes.some((r) => pathname.startsWith(r)) && session) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    // Protect user routes
    if (protectedRoutes.some((r) => pathname.startsWith(r)) && !session) {
        const url = new URL('/login', request.url);
        url.searchParams.set('callbackUrl', pathname);
        return NextResponse.redirect(url);
    }

    // Protect admin routes
    if (adminRoutes.some((r) => pathname.startsWith(r))) {
        if (!session) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        if ((session as any)?.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    return response;
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|images|manifest.json).*)',
    ],
};
