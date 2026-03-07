import { redirect } from "next/navigation"
import { DashboardAppShell } from "@/components/dashboard/app-shell"
import { DashboardProvider } from "@/lib/dashboard-context"
import { createClient } from "@/lib/supabase-server"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    // Server-side auth guard — defense-in-depth alongside middleware
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    return (
        <DashboardProvider>
            <div className="dashboard-theme min-h-screen">
                <DashboardAppShell>
                    {children}
                </DashboardAppShell>
            </div>
        </DashboardProvider>
    )
}
