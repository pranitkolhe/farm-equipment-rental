"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import type { Equipment, User } from "@/types"

export default function NewBooking() {
  const searchParams = useSearchParams()
  const equipmentId = searchParams.get("equipment_id")
  const router = useRouter()

  const [equipment, setEquipment] = useState<Equipment | null>(null)
  const [owner, setOwner] = useState<User | null>(null)
  const [rentalType, setRentalType] = useState<"hourly" | "daily" | "weekly">("daily")
  const [quantity, setQuantity] = useState(1)
  const [startDate, setStartDate] = useState("")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const supabase = createClient()

  useEffect(() => {
    if (!equipmentId) {
      router.push("/equipment")
      return
    }

    const fetchEquipment = async () => {
      try {
        const { data, error: fetchError } = await supabase.from("equipment").select("*").eq("id", equipmentId).single()

        if (fetchError) throw fetchError
        setEquipment(data)

        const { data: ownerData } = await supabase.from("users").select("*").eq("id", data.owner_id).single()

        if (ownerData) setOwner(ownerData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error fetching equipment")
      }
    }

    fetchEquipment()
  }, [equipmentId, supabase, router])

  const calculateTotal = () => {
    if (!equipment) return 0

    let rate = 0
    if (rentalType === "hourly") rate = equipment.hourly_rate || 0
    else if (rentalType === "daily") rate = equipment.daily_rate || 0
    else rate = equipment.weekly_rate || 0

    return rate * quantity
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const { data: authData } = await supabase.auth.getUser()
      if (!authData.user) throw new Error("Not authenticated")

      if (!startDate) throw new Error("Start date is required")
      if (!equipment) throw new Error("Equipment not found")

      const startDateTime = new Date(startDate)
      const endDateTime = new Date(startDateTime)

      if (rentalType === "hourly") endDateTime.setHours(endDateTime.getHours() + quantity)
      else if (rentalType === "daily") endDateTime.setDate(endDateTime.getDate() + quantity)
      else endDateTime.setDate(endDateTime.getDate() + quantity * 7)

      const totalAmount = calculateTotal()

      const { data: booking, error: bookingError } = await supabase
        .from("bookings")
        .insert([
          {
            renter_id: authData.user.id,
            owner_id: equipment.owner_id,
            equipment_id: equipment.id,
            start_date: startDateTime.toISOString(),
            end_date: endDateTime.toISOString(),
            status: "pending",
            rental_type: rentalType,
            total_hours: rentalType === "hourly" ? quantity : null,
            total_days: rentalType === "daily" ? quantity : null,
            total_amount: totalAmount,
            deposit_amount: totalAmount * 0.2,
            notes,
          },
        ])
        .select()

      if (bookingError) throw bookingError

      // Redirect to payment
      router.push(`/payment?booking_id=${booking[0].id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error creating booking")
    } finally {
      setLoading(false)
    }
  }

  if (!equipment)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">{error || "Loading..."}</p>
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
          <Link href={`/equipment/${equipmentId}`}>
            <Button variant="outline">Back</Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Book Equipment</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Booking Form */}
          <div className="md:col-span-2">
            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">{error}</div>}

                <div>
                  <label className="block text-sm font-medium mb-1">Rental Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["hourly", "daily", "weekly"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setRentalType(type as any)}
                        className={`py-2 px-3 rounded-md border transition font-medium capitalize ${
                          rentalType === type
                            ? "bg-primary text-white border-primary"
                            : "border-border hover:border-primary"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Quantity ({rentalType})</label>
                  <Input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number.parseInt(e.target.value))}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Start Date & Time</label>
                  <Input
                    type="datetime-local"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special requirements or messages for the owner?"
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary-dark" disabled={loading}>
                  {loading ? "Processing..." : "Proceed to Payment"}
                </Button>
              </form>
            </Card>
          </div>

          {/* Summary */}
          <div>
            <Card className="p-6 sticky top-20">
              <h3 className="font-bold text-lg mb-4">Booking Summary</h3>

              <div className="space-y-3 pb-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Equipment:</span>
                  <span className="font-medium">{equipment.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium capitalize">{rentalType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">
                    {quantity} {rentalType}
                    {quantity > 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              <div className="py-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rental Amount:</span>
                  <span className="font-medium">₹{calculateTotal()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deposit (20%):</span>
                  <span className="font-medium">₹{(calculateTotal() * 0.2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-3 border-t border-border">
                  <span>Total:</span>
                  <span className="text-primary">₹{(calculateTotal() * 1.2).toFixed(2)}</span>
                </div>
              </div>

              {owner && (
                <Card className="p-3 bg-gray-50 mt-4">
                  <p className="text-xs font-medium text-muted-foreground mb-2">Equipment Owner</p>
                  <p className="font-semibold text-sm">{owner.full_name}</p>
                  <p className="text-xs text-muted-foreground">⭐ {owner.rating}</p>
                </Card>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
