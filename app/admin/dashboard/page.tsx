"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import type { User, Dispute } from "@/types"

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [disputes, setDisputes] = useState<Dispute[]>([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalRevenue: 0,
    activeDisputes: 0,
  })
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const { data: authData } = await supabase.auth.getUser()
        if (!authData.user) {
          router.push("/auth/login")
          return
        }

        const { data: userData } = await supabase.from("users").select("*").eq("id", authData.user.id).single()

        if (userData?.role !== "admin") {
          router.push("/dashboard")
          return
        }

        setUser(userData)

        // Fetch admin stats
        const { count: userCount } = await supabase.from("users").select("*", { count: "exact" })

        const { count: bookingCount } = await supabase.from("bookings").select("*", { count: "exact" })

        const { data: paymentData } = await supabase.from("payments").select("amount").eq("status", "completed")

        const totalRevenue = paymentData?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0

        const { data: disputeData } = await supabase
          .from("disputes")
          .select("*")
          .in("status", ["open", "in_review"])
          .order("created_at", { ascending: false })

        setStats({
          totalUsers: userCount || 0,
          totalBookings: bookingCount || 0,
          totalRevenue,
          activeDisputes: disputeData?.length || 0,
        })

        setDisputes(disputeData || [])
      } catch (error) {
        console.error("Error fetching admin data:", error)
      } finally {
        setLoading(false)
      }
    }

    checkAdmin()
  }, [supabase, router])

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )

  if (!user || user.role !== "admin")
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Admin access required</p>
        </Card>
      </div>
    )

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/admin/dashboard" className="text-2xl font-bold text-primary">
            FarmEquip Admin
          </Link>
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button variant="outline">Back to Platform</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="text-gray-600 text-sm font-medium">Total Users</div>
            <div className="text-3xl font-bold text-primary mt-2">{stats.totalUsers}</div>
          </Card>

          <Card className="p-6">
            <div className="text-gray-600 text-sm font-medium">Total Bookings</div>
            <div className="text-3xl font-bold text-primary mt-2">{stats.totalBookings}</div>
          </Card>

          <Card className="p-6">
            <div className="text-gray-600 text-sm font-medium">Total Revenue</div>
            <div className="text-3xl font-bold text-primary mt-2">₹{(stats.totalRevenue / 100000).toFixed(0)}L</div>
          </Card>

          <Card className="p-6">
            <div className="text-gray-600 text-sm font-medium">Active Disputes</div>
            <div className="text-3xl font-bold text-destructive mt-2">{stats.activeDisputes}</div>
          </Card>
        </div>

        {/* Disputes Management */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Active Disputes</h2>
          {disputes.length > 0 ? (
            <div className="grid gap-4">
              {disputes.map((dispute) => (
                <Card key={dispute.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-lg">{dispute.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{dispute.description}</p>
                      <div className="flex gap-4 mt-2">
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded ${
                            dispute.status === "open"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-orange-100 text-orange-800"
                          }`}
                        >
                          {dispute.status.toUpperCase()}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Opened: {new Date(dispute.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Link href={`/admin/disputes/${dispute.id}`}>
                      <Button variant="outline">Resolve</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No active disputes</p>
            </Card>
          )}
        </div>

        {/* Management Links */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <Link href="/admin/users">
            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="font-bold text-lg mb-2">User Management</h3>
              <p className="text-muted-foreground text-sm">View and manage user accounts</p>
            </Card>
          </Link>

          <Link href="/admin/equipment">
            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="font-bold text-lg mb-2">Equipment Listings</h3>
              <p className="text-muted-foreground text-sm">Monitor equipment listings</p>
            </Card>
          </Link>

          <Link href="/admin/payments">
            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="font-bold text-lg mb-2">Payments & Revenue</h3>
              <p className="text-muted-foreground text-sm">View payment transactions</p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
