"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { EQUIPMENT_CATEGORIES } from "@/lib/constants"

export default function AddEquipment() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "Tractor",
    hourly_rate: "",
    daily_rate: "",
    weekly_rate: "",
    insurance_required: true,
    gps_enabled: false,
    location_name: "",
    latitude: "",
    longitude: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const supabase = createClient()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const { data: authData } = await supabase.auth.getUser()
      if (!authData.user) throw new Error("Not authenticated")

      const equipmentData = {
        owner_id: authData.user.id,
        name: formData.name,
        description: formData.description,
        category: formData.category,
        hourly_rate: formData.hourly_rate ? Number.parseFloat(formData.hourly_rate) : null,
        daily_rate: formData.daily_rate ? Number.parseFloat(formData.daily_rate) : null,
        weekly_rate: formData.weekly_rate ? Number.parseFloat(formData.weekly_rate) : null,
        insurance_required: formData.insurance_required,
        gps_enabled: formData.gps_enabled,
        location_name: formData.location_name,
        latitude: formData.latitude ? Number.parseFloat(formData.latitude) : null,
        longitude: formData.longitude ? Number.parseFloat(formData.longitude) : null,
        available: true,
      }

      const { data, error: insertError } = await supabase.from("equipment").insert([equipmentData]).select()

      if (insertError) throw insertError

      router.push(`/equipment/${data[0].id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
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

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Add Equipment</h1>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">{error}</div>}

            <div>
              <label className="block text-sm font-medium mb-1">Equipment Name *</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., John Deere Tractor 5100D"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your equipment, condition, features, etc."
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {EQUIPMENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Hourly Rate (₹)</label>
                <Input
                  type="number"
                  name="hourly_rate"
                  value={formData.hourly_rate}
                  onChange={handleInputChange}
                  placeholder="500"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Daily Rate (₹)</label>
                <Input
                  type="number"
                  name="daily_rate"
                  value={formData.daily_rate}
                  onChange={handleInputChange}
                  placeholder="2000"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Weekly Rate (₹)</label>
                <Input
                  type="number"
                  name="weekly_rate"
                  value={formData.weekly_rate}
                  onChange={handleInputChange}
                  placeholder="10000"
                  step="0.01"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Location Name</label>
                <Input
                  type="text"
                  name="location_name"
                  value={formData.location_name}
                  onChange={handleInputChange}
                  placeholder="Village, District"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Latitude</label>
                <Input
                  type="number"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleInputChange}
                  placeholder="20.5937"
                  step="0.0001"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Longitude</label>
              <Input
                type="number"
                name="longitude"
                value={formData.longitude}
                onChange={handleInputChange}
                placeholder="78.9629"
                step="0.0001"
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="insurance_required"
                  checked={formData.insurance_required}
                  onChange={handleInputChange}
                  className="rounded border-border"
                />
                <span className="text-sm font-medium">Insurance Required</span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="gps_enabled"
                  checked={formData.gps_enabled}
                  onChange={handleInputChange}
                  className="rounded border-border"
                />
                <span className="text-sm font-medium">GPS Tracking Enabled</span>
              </label>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary-dark" disabled={loading}>
              {loading ? "Adding Equipment..." : "Add Equipment"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
