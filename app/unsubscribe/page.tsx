import Link from 'next/link'

export default function UnsubscribePage({
    searchParams,
}: {
    searchParams: { email?: string }
}) {
    const email = searchParams.email ?? ''

    return (
        <div className="flex min-h-screen items-center justify-center p-8">
            <div className="max-w-md w-full text-center space-y-4">
                <h1 className="text-2xl font-bold">Unsubscribed</h1>
                {email ? (
                    <p className="text-muted-foreground">
                        <strong>{email}</strong> has been removed from our mailing list. You will no longer receive transactional emails from MyNextBlog.
                    </p>
                ) : (
                    <p className="text-muted-foreground">
                        You have been removed from our mailing list.
                    </p>
                )}
                <p className="text-sm text-muted-foreground">
                    Note: You will still receive essential account and security notifications.
                </p>
                <Link
                    href="/dashboard"
                    className="inline-block mt-4 text-sm font-medium text-primary hover:underline"
                >
                    Return to Dashboard
                </Link>
            </div>
        </div>
    )
}
