"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import type { Booking } from "@/types"

export default function Payment() {
  const searchParams = useSearchParams()
  const bookingId = searchParams.get("booking_id")
  const router = useRouter()

  const [booking, setBooking] = useState<Booking | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "bank_transfer">("stripe")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const supabase = createClient()

  useEffect(() => {
    if (!bookingId) {
      router.push("/equipment")
      return
    }

    const fetchBooking = async () => {
      try {
        const { data, error: fetchError } = await supabase.from("bookings").select("*").eq("id", bookingId).single()

        if (fetchError) throw fetchError
        setBooking(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error fetching booking")
      }
    }

    fetchBooking()
  }, [bookingId, supabase, router])

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const { data: authData } = await supabase.auth.getUser()
      if (!authData.user) throw new Error("Not authenticated")
      if (!booking) throw new Error("Booking not found")

      // Create payment record
      const { data: payment, error: paymentError } = await supabase
        .from("payments")
        .insert([
          {
            booking_id: booking.id,
            payer_id: authData.user.id,
            receiver_id: booking.owner_id,
            amount: booking.total_amount || 0,
            payment_method: paymentMethod,
            status: "pending",
          },
        ])
        .select()

      if (paymentError) throw paymentError

      if (paymentMethod === "stripe") {
        // In a real app, you would integrate Stripe here
        // For now, just simulate success
        setTimeout(async () => {
          const { error: updateError } = await supabase
            .from("payments")
            .update({ status: "completed" })
            .eq("id", payment[0].id)

          await supabase.from("bookings").update({ status: "confirmed" }).eq("id", booking.id)

          router.push(`/bookings/${booking.id}?status=success`)
        }, 2000)
      } else {
        // Bank transfer - show account details
        router.push(`/payment/bank-transfer?payment_id=${payment[0].id}`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error processing payment")
    } finally {
      setLoading(false)
    }
  }

  if (!booking)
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
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Complete Payment</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="md:col-span-2">
            <Card className="p-6">
              <form onSubmit={handlePayment} className="space-y-6">
                {error && <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">{error}</div>}

                <div>
                  <label className="block text-sm font-medium mb-3">Payment Method</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="payment_method"
                        value="stripe"
                        checked={paymentMethod === "stripe"}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                      />
                      <div>
                        <p className="font-medium">Credit/Debit Card</p>
                        <p className="text-sm text-muted-foreground">Powered by Stripe</p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="payment_method"
                        value="bank_transfer"
                        checked={paymentMethod === "bank_transfer"}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                      />
                      <div>
                        <p className="font-medium">Bank Transfer</p>
                        <p className="text-sm text-muted-foreground">Direct bank transfer</p>
                      </div>
                    </label>
                  </div>
                </div>

                {paymentMethod === "stripe" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Card Number</label>
                      <Input type="text" placeholder="4242 4242 4242 4242" pattern="[0-9\s]{13,19}" required />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Expiry Date</label>
                        <Input type="text" placeholder="MM/YY" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">CVC</label>
                        <Input type="text" placeholder="123" pattern="[0-9]{3,4}" required />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Cardholder Name</label>
                      <Input type="text" placeholder="Your Name" required />
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full bg-primary hover:bg-primary-dark" disabled={loading}>
                  {loading ? "Processing..." : `Pay ₹${booking.total_amount}`}
                </Button>
              </form>
            </Card>
          </div>

          {/* Summary */}
          <div>
            <Card className="p-6 sticky top-20">
              <h3 className="font-bold text-lg mb-4">Payment Summary</h3>

              <div className="space-y-3 pb-4 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Booking ID:</span>
                  <span className="font-mono text-sm">{booking.id.slice(0, 8)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Equipment:</span>
                  <span className="text-sm font-medium">Rental</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-sm">Rental Type:</span>
                  <span className="text-sm font-medium capitalize">{booking.rental_type}</span>
                </div>
              </div>

              <div className="py-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rental Amount:</span>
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

                <div className="pt-3 border-t border-border">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Due:</span>
                    <span className="text-primary">₹{((booking.total_amount || 0) * 1.2 * 1.08).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Card className="p-3 bg-blue-50 mt-4 border-blue-200">
                <p className="text-xs font-medium text-blue-900">Test Card Number: 4242 4242 4242 4242</p>
              </Card>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
