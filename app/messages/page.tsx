"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import type { Message, User } from "@/types"

export default function MessagesPage() {
  const [conversations, setConversations] = useState<{ user: User; lastMessage: Message | null }[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const { data: authData } = await supabase.auth.getUser()
        if (!authData.user) {
          router.push("/auth/login")
          return
        }

        const { data: messages } = await supabase
          .from("messages")
          .select("*")
          .or(`sender_id.eq.${authData.user.id},receiver_id.eq.${authData.user.id}`)
          .order("created_at", { ascending: false })

        // Group by conversation
        const convMap = new Map()
        for (const msg of messages || []) {
          const other = msg.sender_id === authData.user.id ? msg.receiver_id : msg.sender_id
          if (!convMap.has(other)) {
            const { data: userData } = await supabase.from("users").select("*").eq("id", other).single()

            convMap.set(other, { user: userData, lastMessage: msg })
          }
        }

        setConversations(Array.from(convMap.values()))
      } catch (error) {
        console.error("Error fetching conversations:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchConversations()
  }, [supabase, router])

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
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Messages</h1>

        {conversations.length > 0 ? (
          <div className="space-y-2">
            {conversations.map((conv) => (
              <Link key={conv.user.id} href={`/messages/${conv.user.id}`}>
                <Card className="p-4 hover:shadow-lg transition cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{conv.user.full_name}</h3>
                      {conv.lastMessage && (
                        <p className="text-sm text-muted-foreground line-clamp-1">{conv.lastMessage.message}</p>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(conv.lastMessage?.created_at || "").toLocaleDateString()}
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No messages yet</p>
          </Card>
        )}
      </div>
    </div>
  )
}
