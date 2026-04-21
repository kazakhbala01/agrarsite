import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
   const token = req.cookies.get("authjs.session-token")?.value || req.cookies.get("__Secure-authjs.session-token")?.value;
   const url = req.nextUrl.pathname;
   
   if (url.startsWith('/admin') && !url.startsWith('/admin/login')) {
      if (!token) {
         return NextResponse.redirect(new URL('/admin/login', req.url));
      }
   }
   
   if (url.startsWith('/admin/login') && token) {
      return NextResponse.redirect(new URL('/admin/dashboard', req.url));
   }
   
   return NextResponse.next();
}

export const proxyConfig = {
  matcher: ['/admin/:path*'],
};
