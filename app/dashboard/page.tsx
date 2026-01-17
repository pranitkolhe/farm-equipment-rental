"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import type { User, Booking } from "@/types"

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const { data: authData } = await supabase.auth.getUser()
        if (!authData.user) {
          router.push("/auth/login")
          return
        }

        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("*")
          .eq("id", authData.user.id)
          .single()

        if (userError) throw userError
        setUser(userData)

        // Fetch recent bookings
        const { data: bookings } = await supabase
          .from("bookings")
          .select("*")
          .or(`renter_id.eq.${authData.user.id},owner_id.eq.${authData.user.id}`)
          .order("created_at", { ascending: false })
          .limit(5)

        if (bookings) setRecentBookings(bookings)
      } catch (error) {
        console.error("Error fetching user data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [supabase, router])

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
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
              <Button variant="outline">Browse Equipment</Button>
            </Link>
            {user?.role === "equipment_owner" && (
              <Link href="/equipment/add">
                <Button className="bg-primary hover:bg-primary-dark">Add Equipment</Button>
              </Link>
            )}
            <Link href="/profile">
              <Button variant="outline">Profile</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, {user?.full_name}!</h1>
          <p className="text-muted-foreground text-lg">
            {user?.role === "farmer"
              ? "Browse and rent agricultural equipment from verified owners in your area."
              : "Manage your equipment listings and rental bookings."}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="text-gray-600 text-sm font-medium">Total Rentals</div>
            <div className="text-3xl font-bold text-primary mt-2">{user?.total_rentals || 0}</div>
          </Card>

          <Card className="p-6">
            <div className="text-gray-600 text-sm font-medium">Rating</div>
            <div className="text-3xl font-bold text-primary mt-2">{user?.rating.toFixed(1) || "N/A"}</div>
          </Card>

          <Card className="p-6">
            <div className="text-gray-600 text-sm font-medium">Verified</div>
            <div className="text-3xl font-bold text-primary mt-2">{user?.verified ? "Yes" : "No"}</div>
          </Card>

          <Card className="p-6">
            <div className="text-gray-600 text-sm font-medium">Active Bookings</div>
            <div className="text-3xl font-bold text-primary mt-2">
              {recentBookings.filter((b) => b.status === "active").length}
            </div>
          </Card>
        </div>

        {/* Recent Bookings */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Recent Bookings</h2>
          {recentBookings.length > 0 ? (
            <div className="grid gap-4">
              {recentBookings.map((booking) => (
                <Card key={booking.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">Equipment Booking</p>
                    <p className="text-sm text-muted-foreground">
                      Status: <span className="font-medium">{booking.status}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">Amount: ₹{booking.total_amount}</p>
                  </div>
                  <Link href={`/bookings/${booking.id}`}>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground mb-4">No bookings yet</p>
              <Link href="/equipment">
                <Button className="bg-primary hover:bg-primary-dark">Browse Equipment</Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
