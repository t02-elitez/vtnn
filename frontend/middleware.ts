import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const adminRoutes = ['/admin', '/admin/dashboard'];
const authRoutes = ['/admin/login'];

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const cookieStore = await cookies();
  const token = cookieStore.get('accessToken')?.value;

  const isAdminRoute = path.startsWith('/admin');
  const isAuthRoute = path === '/admin/login';
  const isDashboardRoute = path === '/admin/dashboard';

  // Auth routes don't need authentication check
  if (isAuthRoute) {
    // Already has token -> redirect to dashboard
    if (token) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
    return NextResponse.next();
  }

  // If accessing admin route (except login), verify authentication
  if (isAdminRoute) {
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    // Verify token and check admin role
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/auth/me`, {
        headers: { Cookie: `accessToken=${token}` },
      });

      if (!response.ok) {
        return NextResponse.redirect(new URL('/admin/login', request.url));
      }

      const { user } = await response.json();
      if (user?.role !== 'admin') {
        return NextResponse.redirect(new URL('/admin/login', request.url));
      }

      // Already on /admin root and has valid token -> redirect to dashboard
      if (path === '/admin') {
        return NextResponse.redirect(new URL('/admin/dashboard', request.url));
      }
    } catch {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
