import { NextResponse } from 'next/server'

// This function can be marked `async` if using `await` inside
export function middleware(request) {
  // Get token from cookies (not localStorage since middleware runs on server)
  const token = request.cookies.get("authToken")?.value;

  console.log(token, "token")
  
  // If no token and trying to access protected routes, redirect to login
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // If has token and trying to access login/register, redirect to dashboard
  if (token && (request.nextUrl.pathname === '/' || request.nextUrl.pathname === '/register')) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/',
    '/register'
  ],
}