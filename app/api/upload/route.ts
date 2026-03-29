import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"

export const maxDuration = 60

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp", "image/avif"]
const MAX_SIZE_MB = 5
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024

export async function POST(req: NextRequest) {
    // Authenticate
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Parse multipart form
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
        return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Validate type
    if (!ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json(
            { error: `Invalid file type. Allowed: ${ALLOWED_TYPES.map(t => t.split("/")[1]).join(", ")}` },
            { status: 400 }
        )
    }

    // Validate size
    if (file.size > MAX_SIZE_BYTES) {
        return NextResponse.json(
            { error: `File too large. Maximum size is ${MAX_SIZE_MB}MB` },
            { status: 400 }
        )
    }

    // Build storage path: uploads/{userId}/{timestamp}-{filename}
    const ext = file.name.split(".").pop() ?? "jpg"
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
    const path = `${user.id}/${Date.now()}-${safeName}`

    const arrayBuffer = await file.arrayBuffer()
    const buffer = new Uint8Array(arrayBuffer)

    const { error: uploadError } = await supabase.storage
        .from("editor-uploads")
        .upload(path, buffer, {
            contentType: file.type,
            upsert: false,
        })

    if (uploadError) {
        console.error("[Upload] Storage error:", uploadError)
        return NextResponse.json({ error: "Upload failed. Please try again." }, { status: 500 })
    }

    const { data: urlData } = supabase.storage
        .from("editor-uploads")
        .getPublicUrl(path)

    return NextResponse.json({ url: urlData.publicUrl })
}
