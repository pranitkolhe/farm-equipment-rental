export interface User {
  id: string
  email: string
  full_name: string
  phone_number?: string
  role: "farmer" | "equipment_owner" | "admin"
  avatar_url?: string
  bio?: string
  location?: string
  latitude?: number
  longitude?: number
  verified: boolean
  rating: number
  total_ratings: number
  total_rentals: number
  farm_size_acres?: number
  farm_type?: string
  aadhar_number?: string
  bank_account_verified: boolean
  created_at: string
  updated_at: string
}

export interface Equipment {
  id: string
  owner_id: string
  name: string
  description?: string
  category: string
  image_urls?: string[]
  specifications?: Record<string, any>
  hourly_rate?: number
  daily_rate?: number
  weekly_rate?: number
  insurance_required: boolean
  available: boolean
  latitude?: number
  longitude?: number
  location_name?: string
  gps_enabled: boolean
  gps_device_id?: string
  total_bookings: number
  rating: number
  total_reviews: number
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  renter_id: string
  owner_id: string
  equipment_id: string
  start_date: string
  end_date: string
  status: "pending" | "confirmed" | "active" | "completed" | "cancelled"
  rental_type: "hourly" | "daily" | "weekly"
  total_hours?: number
  total_days?: number
  total_amount: number
  deposit_amount?: number
  notes?: string
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  booking_id: string
  payer_id: string
  receiver_id: string
  amount: number
  payment_method: "stripe" | "bank_transfer"
  status: "pending" | "completed" | "failed" | "refunded"
  stripe_payment_intent_id?: string
  stripe_charge_id?: string
  bank_transfer_reference?: string
  transaction_id?: string
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  sender_id: string
  receiver_id: string
  booking_id?: string
  message: string
  is_read: boolean
  created_at: string
}

export interface Rating {
  id: string
  booking_id: string
  rater_id: string
  rated_user_id: string
  rated_equipment_id?: string
  rating: number
  review?: string
  aspects?: {
    punctuality?: number
    condition?: number
    communication?: number
  }
  created_at: string
}

export interface Dispute {
  id: string
  booking_id: string
  raised_by_id: string
  raised_against_id: string
  title: string
  description: string
  status: "open" | "in_review" | "resolved" | "closed"
  resolution?: string
  resolved_by_admin_id?: string
  created_at: string
  updated_at: string
}
