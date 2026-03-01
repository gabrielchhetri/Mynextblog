import { Metadata } from "next"

export const metadata: Metadata = {
    title: 'Payment Failed',
    description: 'Payment was not completed',
    robots: {
        index: false,
        follow: false,
    },
}

export default function PaymentFailureLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
