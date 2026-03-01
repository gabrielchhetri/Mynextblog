import { DashboardAppShell } from "@/components/dashboard/app-shell"
import { DashboardProvider } from "@/lib/dashboard-context"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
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
