'use client'

import React from 'react'
import { useRouter } from 'next/navigation'

export interface IUser {
    id: number
    username: string
    email: string
    role: "ADMIN" | "USER"
    created_at: string
    updated_at: string
}

export default function UserDashboard() {
  const router = useRouter()

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 bg-info text-white p-5 mb-4 rounded-3">
        <div className="card-body">
          <h1 className="fw-bold mb-2">Selamat Bekerja Kasir tersayang</h1>
          <p className="lead opacity-95">
            Temukan berbagai macam plastik PE, PP, HD, mika, hingga perlengkapan packing terlengkap dengan harga terbaik.
          </p>
        </div>
      </div>
    </div>
  )
}