"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function VerificationPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✓</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">Check Your Email</h1>
        </div>

        <p className="text-muted-foreground mb-6">
          We've sent a confirmation link to your email address. Please click the link to verify your account and get
          started.
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm text-blue-900">
          <p className="font-medium mb-2">Didn't receive an email?</p>
          <p>Check your spam folder or wait a few minutes and try signing up again.</p>
        </div>

        <Link href="/auth/login">
          <Button variant="outline" className="w-full bg-transparent">
            Back to Login
          </Button>
        </Link>
      </Card>
    </div>
  )
}
