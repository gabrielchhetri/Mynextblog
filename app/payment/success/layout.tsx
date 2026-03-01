import { Metadata } from "next"

export const metadata: Metadata = {
    title: 'Payment Successful',
    description: 'Your credits have been added successfully',
    robots: {
        index: false,
        follow: false,
    },
}

export default function PaymentSuccessLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
