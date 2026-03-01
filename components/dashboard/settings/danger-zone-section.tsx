"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Sun, Moon, Monitor, Globe, Clock, FileText, Palette, Check, RefreshCcw, AlertTriangle } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function DangerZoneSection() {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false)
    const [action, setAction] = useState("") // 'reset', 'export', 'delete'

    const handleConfirm = async () => {
        setIsConfirmOpen(false) // Close dialog first
        if (action === "reset") {
            // Simulate clear cache
            await new Promise(resolve => setTimeout(resolve, 1000))
            toast.success("Application cache purged successfully.")
        } else if (action === "export") {
            // Simulate export
            await new Promise(resolve => setTimeout(resolve, 2000))
            toast.success("Your data export has been queued. You'll receive an email with the download link.")
        } else if (action === "delete") {
            // Simulate delete
            await new Promise(resolve => setTimeout(resolve, 1500))
            toast.success("Account deletion request submitted. You'll receive a confirmation email.")
        }
        setAction("") // Reset action
    }

    return (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
            {/* Destructive Actions */}
            <div className="rounded-3xl border border-destructive/30 bg-destructive/[0.02] overflow-hidden group">
                <div className="p-8 border-b border-destructive/10">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-destructive/10 flex items-center justify-center text-destructive shadow-inner-sm transition-transform duration-500 group-hover:scale-110">
                            <AlertTriangle className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight text-destructive">Termination Protocol</h3>
                            <p className="text-xs text-muted-foreground font-medium mt-1">Irrevocable actions regarding your account integrity and data.</p>
                        </div>
                    </div>
                </div>

                <div className="divide-y divide-destructive/10">
                    {/* Clear Cache */}
                    <div className="p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 hover:bg-destructive/[0.01] transition-colors">
                        <div className="space-y-1">
                            <h4 className="text-sm font-black tracking-tight">Purge Application Cache</h4>
                            <p className="text-[11px] text-muted-foreground font-medium max-w-md">
                                Clear localized session data and refresh the publishing engine. This will not affect your cloud-stored content.
                            </p>
                        </div>
                        <Button
                            variant="outline"
                            className="rounded-xl font-bold text-[10px] h-10 px-6 border-destructive/20 hover:bg-destructive/10 hover:text-destructive transition-all"
                            onClick={() => {
                                setAction("reset")
                                setIsConfirmOpen(true)
                            }}
                        >
                            EXECUTE PURGE
                        </Button>
                    </div>

                    {/* Export Data */}
                    <div className="p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 hover:bg-destructive/[0.01] transition-colors">
                        <div className="space-y-1">
                            <h4 className="text-sm font-black tracking-tight">Generate Data Archive</h4>
                            <p className="text-[11px] text-muted-foreground font-medium max-w-md">
                                Request a complete JSON export of your personas, publishing history, and API configurations.
                            </p>
                        </div>
                        <Button
                            variant="outline"
                            className="rounded-xl font-bold text-[10px] h-10 px-6 border-muted/30 hover:bg-muted/10 transition-all"
                            onClick={() => {
                                setAction("export")
                                setIsConfirmOpen(true)
                            }}
                        >
                            INITIATE EXPORT
                        </Button>
                    </div>

                    {/* Delete Account */}
                    <div className="p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 bg-destructive/[0.03] hover:bg-destructive/[0.05] transition-colors">
                        <div className="space-y-1">
                            <h4 className="text-sm font-black tracking-tight text-destructive-foreground">Deactivate Primary Account</h4>
                            <p className="text-[11px] text-muted-foreground font-medium max-w-md">
                                Irreversibly delete your profile, all connected platforms, and generated content. This action cannot be undone.
                            </p>
                        </div>
                        <Button
                            variant="destructive"
                            className="rounded-xl font-black text-[10px] h-11 px-8 shadow-lg shadow-destructive/20"
                            onClick={() => {
                                setAction("delete")
                                setIsConfirmOpen(true)
                            }}
                        >
                            TERMINATE ACCOUNT
                        </Button>
                    </div>
                </div>
            </div>

            <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
                <AlertDialogContent className="rounded-3xl border-destructive/20 bg-card">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-xl font-bold tracking-tight text-destructive">
                            {action === "reset" && "Confirm System Purge"}
                            {action === "export" && "Archive Generation"}
                            {action === "delete" && "Final Account Termination"}
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-sm font-medium text-muted-foreground">
                            {action === "reset" && "This will clear all local session tokens and reset the UI state. You will need to log in again."}
                            {action === "export" && "We are preparing your data archive. A download link will be sent to your registered email address."}
                            {action === "delete" && "This is your final warning. All data associated with this account will be permanently obliterated from our servers."}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="gap-2">
                        <AlertDialogCancel className="rounded-xl font-bold text-xs h-11 border-muted/30">ABORT</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirm}
                            className={cn(
                                "rounded-xl font-black text-xs h-11 px-8 shadow-lg",
                                action === "delete" ? "bg-destructive hover:bg-destructive/90 shadow-destructive/20" : "bg-primary hover:bg-primary/90 shadow-primary/20"
                            )}
                        >
                            {action === "delete" ? "CONFIRM TERMINATION" : "PROCEED"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
