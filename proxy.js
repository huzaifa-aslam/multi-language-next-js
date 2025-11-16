import { NextResponse } from "next/server"
import { LOCALES, DEFAULT_LOCALE, isValidLocale } from "@/lib/i18n/locales"

export default function proxy(request) {
  const pathname = request.nextUrl.pathname

  // Check if the pathname already has a locale
  const localeSegment = pathname.split("/")[1]

  if (isValidLocale(localeSegment)) {
    return NextResponse.next()
  }

  // No locale in URL - redirect to default locale
  const newPathname = `/${DEFAULT_LOCALE}${pathname}`
  return NextResponse.redirect(new URL(newPathname, request.url))
}

export const config = {
  matcher: [
    // Skip all internal paths (_next, api, static files, etc.)
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}
