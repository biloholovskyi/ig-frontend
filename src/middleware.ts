import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Protect all routes inside (dashboard) route group
export function middleware(request: NextRequest) {
  const token = request.cookies.get('ig_session')?.value
  const { pathname } = request.nextUrl

  const isDashboardRoute =
    pathname.startsWith('/dashboard') || pathname.startsWith('/galleries')

  const isLoginRoute =
    pathname.startsWith('/login') || pathname.startsWith('/register')

  if (isDashboardRoute && !token) {
    const loginUrl = new URL('/login', request.url)
    return NextResponse.redirect(loginUrl)
  }

  if (isLoginRoute && !!token) {
    const dashboardUrl = new URL('/dashboard', request.url)
    return NextResponse.redirect(dashboardUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/galleries/:path*', '/login', '/register'],
}
