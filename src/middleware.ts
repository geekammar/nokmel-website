import { NextResponse, type NextRequest } from 'next/server';
import { parsePublicPath } from '@/i18n/routes';
import { getSessionCookie } from 'better-auth/cookies';

/**
 * Optimistic early redirect for `/admin` (Next.js 15 edge middleware).
 *
 * This is NOT a security boundary: it only checks whether a session cookie is
 * present (Better Auth `getSessionCookie`), never validates it. Actual owner
 * authorization is enforced server-side in admin pages/layouts, server-side
 * data access, route handlers, and future server actions.
 *
 * No open-redirect parameters are forwarded: every redirect targets a fixed
 * app path.
 */

const LOGIN_PATH = '/admin/login';
const COOKIE_PREFIX = 'nokmel';

function privateResponse(response: NextResponse): NextResponse {
  response.headers.set('cache-control', 'no-store');
  return response;
}

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path !== '/admin' && !path.startsWith('/admin/')) {
    const headers = new Headers(request.headers);
    headers.set('x-nokmel-locale', parsePublicPath(path)?.locale ?? 'ar');
    return NextResponse.next({ request: { headers } });
  }
  // Never trust a client-supplied locale header on admin routes.
  const adminHeaders = new Headers(request.headers);
  adminHeaders.set('x-nokmel-locale', 'ar');
  if (path === LOGIN_PATH) {
    return privateResponse(NextResponse.next({ request: { headers: adminHeaders } }));
  }
  const hasSessionCookie = Boolean(
    getSessionCookie(request, { cookiePrefix: COOKIE_PREFIX }),
  );
  if (!hasSessionCookie) {
    return privateResponse(NextResponse.redirect(new URL(LOGIN_PATH, request.nextUrl.origin)));
  }
  return privateResponse(NextResponse.next({ request: { headers: adminHeaders } }));
}

export const config = {
  matcher: ['/', '/features', '/pricing', '/join', '/contact', '/legal', '/privacy', '/terms', '/data-deletion', '/security', '/en/:path*', '/admin', '/admin/:path*'],
};
