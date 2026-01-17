"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Booking, Equipment, User } from "@/types"

export default function BookingDetail() {
  const params = useParams()
  const router = useRouter()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [equipment, setEquipment] = useState<Equipment | null>(null)
  const [owner, setOwner] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState("")
  const supabase = createClient()

  useEffect(() => {
    const fetchBookingDetail = async () => {
      try {
        const { data: bookingData, error: bookingError } = await supabase
          .from("bookings")
          .select("*")
          .eq("id", params.id)
          .single()

        if (bookingError) throw bookingError
        setBooking(bookingData)

        // Fetch equipment details
        const { data: equipData } = await supabase
          .from("equipment")
          .select("*")
          .eq("id", bookingData.equipment_id)
          .single()

        if (equipData) setEquipment(equipData)

        // Fetch owner details
        const { data: ownerData } = await supabase.from("users").select("*").eq("id", bookingData.owner_id).single()

        if (ownerData) setOwner(ownerData)
      } catch (error) {
        console.error("Error fetching booking:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchBookingDetail()

    // Check for success status in URL
    const params_obj = new URLSearchParams(window.location.search)
    if (params_obj.get("status") === "success") {
      setStatus("Payment completed successfully!")
    }
  }, [params.id, supabase])

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )

  if (!booking)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Booking not found</p>
          <Link href="/dashboard">
            <Button className="mt-4 bg-primary hover:bg-primary-dark">Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    )

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold text-primary">
            FarmEquip
          </Link>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Booking Details</h1>

        {status && (
          <Card className="p-4 bg-green-50 border-green-200 mb-6">
            <p className="text-green-800 font-medium">{status}</p>
          </Card>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            {/* Booking Info */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Booking Information</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booking ID:</span>
                  <span className="font-mono">{booking.id.slice(0, 8)}...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span
                    className={`font-medium px-3 py-1 rounded text-sm ${
                      booking.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : booking.status === "cancelled"
                          ? "bg-red-100 text-red-800"
                          : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {booking.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rental Type:</span>
                  <span className="font-medium capitalize">{booking.rental_type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Start Date:</span>
                  <span>{new Date(booking.start_date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">End Date:</span>
                  <span>{new Date(booking.end_date).toLocaleDateString()}</span>
                </div>
              </div>
            </Card>

            {/* Equipment Info */}
            {equipment && (
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Equipment</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span className="font-medium">{equipment.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-medium">{equipment.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rating:</span>
                    <span>⭐ {equipment.rating}</span>
                  </div>
                </div>
              </Card>
            )}

            {/* Owner Info */}
            {owner && (
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Equipment Owner</h2>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">👤</div>
                  <div>
                    <p className="font-semibold">{owner.full_name}</p>
                    <p className="text-sm text-muted-foreground">⭐ {owner.rating}</p>
                    {owner.phone_number && <p className="text-sm text-muted-foreground">{owner.phone_number}</p>}
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Payment Summary */}
          <div>
            <Card className="p-6 sticky top-20">
              <h2 className="text-xl font-bold mb-4">Payment Summary</h2>
              <div className="space-y-3 pb-4 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Equipment Rental:</span>
                  <span className="font-medium">₹{booking.total_amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deposit (20%):</span>
                  <span className="font-medium">₹{((booking.total_amount || 0) * 0.2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Platform Fee (8%):</span>
                  <span className="font-medium">₹{((booking.total_amount || 0) * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="py-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Due:</span>
                  <span className="text-primary">₹{((booking.total_amount || 0) * 1.2 * 1.08).toFixed(2)}</span>
                </div>
              </div>

              {booking.notes && (
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-medium mb-2">Notes:</p>
                  <p className="text-sm text-muted-foreground">{booking.notes}</p>
                </div>
              )}

              {booking.status === "pending" && (
                <Link href={`/payment?booking_id=${booking.id}`}>
                  <Button className="w-full bg-primary hover:bg-primary-dark mt-4">Complete Payment</Button>
                </Link>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
