import { createClient } from "@/lib/supabase-server"
import { redirect } from "next/navigation"
import { EditorLoader } from "./editor-loader"

interface EditorPageProps {
    params: Promise<{
        id: string
    }>
}

export default async function EditorPage({ params }: EditorPageProps) {
    const { id } = await params
    const supabase = await createClient()

    // Verify auth
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        redirect("/login")
    }

    return (
        <div className="flex min-h-screen flex-col">
            <EditorLoader draftId={id} userId={user.id} />
        </div>
    )
}
