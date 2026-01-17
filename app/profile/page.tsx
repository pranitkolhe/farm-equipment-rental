"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import type { User } from "@/types"

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)
  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    bio: "",
    location: "",
    farm_size_acres: "",
    farm_type: "",
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data: authData } = await supabase.auth.getUser()
        if (!authData.user) {
          router.push("/auth/login")
          return
        }

        const { data: userData } = await supabase.from("users").select("*").eq("id", authData.user.id).single()

        if (userData) {
          setUser(userData)
          setFormData({
            full_name: userData.full_name || "",
            phone_number: userData.phone_number || "",
            bio: userData.bio || "",
            location: userData.location || "",
            farm_size_acres: userData.farm_size_acres || "",
            farm_type: userData.farm_type || "",
          })
        }
      } catch (error) {
        console.error("Error fetching user:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [supabase, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage("")

    try {
      const { error } = await supabase
        .from("users")
        .update(formData)
        .eq("id", user?.id || "")

      if (error) throw error

      setMessage("Profile updated successfully!")
      setTimeout(() => setMessage(""), 3000)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Error updating profile")
    } finally {
      setSaving(false)
    }
  }

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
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

      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>

        <Card className="p-6">
          {message && (
            <div
              className={`p-3 rounded-md mb-4 ${
                message.includes("successfully") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            {/* Display User Stats */}
            {user && (
              <div className="grid md:grid-cols-3 gap-4 mb-6 pb-6 border-b border-border">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">Total Rentals</p>
                  <p className="text-2xl font-bold text-primary">{user.total_rentals}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">Rating</p>
                  <p className="text-2xl font-bold text-primary">{user.rating.toFixed(1)}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">Status</p>
                  <p className="text-2xl font-bold text-primary">{user.verified ? "Verified" : "Unverified"}</p>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <Input type="text" name="full_name" value={formData.full_name} onChange={handleInputChange} required />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <Input type="tel" name="phone_number" value={formData.phone_number} onChange={handleInputChange} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Tell us about yourself and your farming experience..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <Input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="City, State"
              />
            </div>

            {user?.role === "farmer" && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-1">Farm Size (acres)</label>
                  <Input
                    type="number"
                    name="farm_size_acres"
                    value={formData.farm_size_acres}
                    onChange={handleInputChange}
                    step="0.1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Farm Type</label>
                  <Input
                    type="text"
                    name="farm_type"
                    value={formData.farm_type}
                    onChange={handleInputChange}
                    placeholder="e.g., Dairy, Crops, Mixed"
                  />
                </div>
              </>
            )}

            <Button type="submit" className="w-full bg-primary hover:bg-primary-dark" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
