import { createClient } from "@/lib/supabase-server"
import { redirect } from "next/navigation"
import Editor from "@/components/editor/editor"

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

    // Fetch draft (mock or real)
    // For now, we will trust the ID and let the Editor component fetch or create
    // In a real app, we check if draft exists and belongs to user here

    return (
        <div className="flex min-h-screen flex-col">
            <Editor draftId={id} userId={user.id} />
        </div>
    )
}
