import Link from "next/link"

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-bg px-6">
            <div className="text-center max-w-md">
                <p className="text-8xl font-display font-black bg-clip-text text-transparent bg-linear-to-r from-violet to-teal">
                    404
                </p>
                <h1 className="mt-4 text-2xl font-display font-bold text-ink">
                    Page not found
                </h1>
                <p className="mt-2 text-ink-soft">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <div className="mt-8 flex items-center justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center rounded-xl bg-violet px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-violet-hover transition-colors"
                    >
                        Go home
                    </Link>
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center justify-center rounded-xl bg-surface-2 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-3 transition-colors"
                    >
                        Dashboard
                    </Link>
                </div>
            </div>
        </div>
    )
}
