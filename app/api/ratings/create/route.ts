import { createServerSideClient } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const supabase = await createServerSideClient()

    const { data: authData } = await supabase.auth.getUser()

    if (!authData.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    const { data: rating, error } = await supabase
      .from("ratings")
      .insert([
        {
          rater_id: authData.user.id,
          ...body,
        },
      ])
      .select()
      .single()

    if (error) throw error

    // Update user rating average
    const { data: allRatings } = await supabase.from("ratings").select("rating").eq("rated_user_id", body.rated_user_id)

    if (allRatings && allRatings.length > 0) {
      const avgRating = allRatings.reduce((sum, r) => sum + r.rating, 0) / allRatings.length

      await supabase
        .from("users")
        .update({
          rating: avgRating,
          total_ratings: allRatings.length,
        })
        .eq("id", body.rated_user_id)
    }

    return NextResponse.json(rating)
  } catch (error) {
    console.error("Error creating rating:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
