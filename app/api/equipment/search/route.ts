import { createServerSideClient } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    const limit = searchParams.get("limit") || "50"

    const supabase = await createServerSideClient()

    let query = supabase.from("equipment").select("*").eq("available", true).limit(Number.parseInt(limit))

    if (category && category !== "all") {
      query = query.eq("category", category)
    }

    if (search) {
      query = query.ilike("name", `%${search}%`)
    }

    const { data, error } = await query.order("created_at", { ascending: false })

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error searching equipment:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
