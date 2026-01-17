"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { Equipment } from "@/types"

export default function EquipmentBrowser() {
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [filteredEquipment, setFilteredEquipment] = useState<Equipment[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const supabase = createClient()

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const { data, error } = await supabase
          .from("equipment")
          .select("*, users:owner_id(full_name, rating, total_ratings)")
          .eq("available", true)
          .order("created_at", { ascending: false })

        if (error) throw error
        setEquipment(data || [])
        setFilteredEquipment(data || [])
      } catch (error) {
        console.error("Error fetching equipment:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchEquipment()
  }, [supabase])

  useEffect(() => {
    let filtered = equipment

    if (searchQuery) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((item) => item.category === categoryFilter)
    }

    setFilteredEquipment(filtered)
  }, [searchQuery, categoryFilter, equipment])

  const categories = ["all", "Tractor", "Harvester", "Plow", "Seeder", "Sprayer", "Thresher"]

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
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
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
            <Link href="/profile">
              <Button variant="outline">Profile</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-6">Browse Equipment</h1>

          <div className="bg-white p-6 rounded-lg border border-border">
            <div className="mb-4">
              <Input
                type="text"
                placeholder="Search equipment by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-md font-medium transition ${
                    categoryFilter === cat ? "bg-primary text-white" : "bg-gray-100 text-foreground hover:bg-gray-200"
                  }`}
                >
                  {cat === "all" ? "All Categories" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Equipment Grid */}
        {filteredEquipment.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {filteredEquipment.map((item) => (
              <Link key={item.id} href={`/equipment/${item.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition cursor-pointer h-full flex flex-col">
                  <div className="bg-gray-200 h-48 flex items-center justify-center">
                    {item.image_urls && item.image_urls.length > 0 ? (
                      <img
                        src={item.image_urls[0] || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-gray-400 text-4xl">🚜</div>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.name}</h3>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>

                    <div className="mb-3 space-y-1">
                      {item.daily_rate && (
                        <p className="text-sm">
                          <span className="font-medium">Daily:</span> ₹{item.daily_rate}
                        </p>
                      )}
                      {item.hourly_rate && (
                        <p className="text-sm">
                          <span className="font-medium">Hourly:</span> ₹{item.hourly_rate}
                        </p>
                      )}
                    </div>

                    <div className="mt-auto pt-3 border-t border-border">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">⭐ {item.rating}</span>
                        <span className="text-primary font-medium">View Details</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg mb-4">No equipment found matching your criteria</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setCategoryFilter("all")
              }}
            >
              Clear Filters
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}
