import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  const guestId = request.cookies.get('guest_id')?.value;

  if (!guestId) {
    const newGuestId = crypto.randomUUID()

    response.cookies.set('guest_id', newGuestId, {
      maxAge: 60 * 60 * 24 * 365, // 1년 유효
      httpOnly: true, // 보안
      secure: process.env.NODE_ENV === 'production', // https 환경에서만 작동
      path: '/' // 사이트 내 모든 경로에서 이 쿠키 사용
    })
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};