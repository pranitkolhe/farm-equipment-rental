"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Equipment, User, Rating } from "@/types"

export default function EquipmentDetail() {
  const params = useParams()
  const router = useRouter()
  const [equipment, setEquipment] = useState<Equipment | null>(null)
  const [owner, setOwner] = useState<User | null>(null)
  const [reviews, setReviews] = useState<Rating[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchEquipmentDetail = async () => {
      try {
        const { data: equipData, error: equipError } = await supabase
          .from("equipment")
          .select("*")
          .eq("id", params.id)
          .single()

        if (equipError) throw equipError
        setEquipment(equipData)

        // Fetch owner details
        const { data: ownerData } = await supabase.from("users").select("*").eq("id", equipData.owner_id).single()

        if (ownerData) setOwner(ownerData)

        // Fetch reviews
        const { data: reviewsData } = await supabase
          .from("ratings")
          .select("*")
          .eq("rated_equipment_id", params.id)
          .order("created_at", { ascending: false })
          .limit(10)

        if (reviewsData) setReviews(reviewsData)
      } catch (error) {
        console.error("Error fetching equipment detail:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchEquipmentDetail()
  }, [params.id, supabase])

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )

  if (!equipment)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-4">Equipment not found</p>
          <Link href="/equipment">
            <Button className="bg-primary hover:bg-primary-dark">Back to Equipment</Button>
          </Link>
        </Card>
      </div>
    )

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold text-primary">
            FarmEquip
          </Link>
          <div className="flex gap-4">
            <Link href="/equipment">
              <Button variant="outline">Back to Browse</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Image Section */}
          <div>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center overflow-hidden mb-4">
              {equipment.image_urls && equipment.image_urls.length > 0 ? (
                <img
                  src={equipment.image_urls[0] || "/placeholder.svg"}
                  alt={equipment.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-gray-400 text-8xl">🚜</div>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">{equipment.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">⭐</span>
              <span className="text-lg font-semibold">{equipment.rating}</span>
              <span className="text-muted-foreground">({equipment.total_reviews} reviews)</span>
            </div>

            <p className="text-muted-foreground mb-6 text-lg">{equipment.description}</p>

            {/* Pricing */}
            <Card className="p-4 mb-6 bg-primary/5">
              <h3 className="font-bold mb-3">Pricing</h3>
              <div className="grid grid-cols-3 gap-4">
                {equipment.hourly_rate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Per Hour</p>
                    <p className="text-2xl font-bold text-primary">₹{equipment.hourly_rate}</p>
                  </div>
                )}
                {equipment.daily_rate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Per Day</p>
                    <p className="text-2xl font-bold text-primary">₹{equipment.daily_rate}</p>
                  </div>
                )}
                {equipment.weekly_rate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Per Week</p>
                    <p className="text-2xl font-bold text-primary">₹{equipment.weekly_rate}</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Owner Info */}
            {owner && (
              <Card className="p-4 mb-6">
                <h3 className="font-bold mb-3">Owner Information</h3>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center text-2xl">👤</div>
                  <div>
                    <p className="font-semibold text-foreground">{owner.full_name}</p>
                    <p className="text-sm text-muted-foreground">
                      ⭐ {owner.rating} ({owner.total_ratings} ratings)
                    </p>
                    {owner.verified && <p className="text-xs text-green-600 font-medium mt-1">✓ Verified</p>}
                  </div>
                </div>
              </Card>
            )}

            {/* Booking Button */}
            <Link href={`/booking/new?equipment_id=${equipment.id}`}>
              <Button className="w-full bg-primary hover:bg-primary-dark py-6 text-lg">Book This Equipment</Button>
            </Link>

            {/* Specifications */}
            {equipment.specifications && Object.keys(equipment.specifications).length > 0 && (
              <Card className="p-4 mt-6">
                <h3 className="font-bold mb-3">Specifications</h3>
                <div className="space-y-2">
                  {Object.entries(equipment.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-muted-foreground capitalize">{key.replace(/_/g, " ")}:</span>
                      <span className="font-medium">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Reviews</h2>
          {reviews.length > 0 ? (
            <div className="grid gap-4">
              {reviews.map((review) => (
                <Card key={review.id} className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-foreground">User Review</p>
                      <p className="text-sm text-muted-foreground">
                        ⭐ {review.rating}/5 - {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {review.review && <p className="text-foreground">{review.review}</p>}
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-6 text-center">
              <p className="text-muted-foreground">No reviews yet</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
