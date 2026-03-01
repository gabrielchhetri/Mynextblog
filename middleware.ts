import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    let response = NextResponse.next({
        request: { headers: request.headers },
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name) { return request.cookies.get(name)?.value },
                set(name, value, options) {
                    request.cookies.set({ name, value, ...options })
                    response = NextResponse.next({ request: { headers: request.headers } })
                    response.cookies.set({ name, value, ...options })
                },
                remove(name, options) {
                    request.cookies.set({ name, value: '', ...options })
                    response = NextResponse.next({ request: { headers: request.headers } })
                    response.cookies.set({ name, value: '', ...options })
                },
            },
        }
    )

    const { data: { user } } = await supabase.auth.getUser()
    const path = request.nextUrl.pathname

    // Auth pages — redirect logged-in users away
    const authPaths = ['/login', '/signup', '/forgot-password', '/reset-password']
    if (user && authPaths.some(p => path.startsWith(p))) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    // Protected paths — redirect logged-out users to login
    const protectedPaths = ['/dashboard', '/editor']
    if (!user && protectedPaths.some(p => path.startsWith(p))) {
        const url = new URL('/login', request.url)
        url.searchParams.set('redirectTo', path)
        return NextResponse.redirect(url)
    }

    return response
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
