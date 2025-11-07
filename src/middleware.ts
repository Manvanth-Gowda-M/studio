import { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Do nothing
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
