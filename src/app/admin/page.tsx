'use client'

import React from 'react'
import { useRouter } from 'next/navigation'

export default function AdminDashboard() {
  const router = useRouter()

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 bg-primary text-white p-5 mb-4 rounded-3">
        <div className="card-body">
          <h1 className="fw-bold mb-2">Selamat Datang, Admin</h1>
          <p className="lead opacity-75">
            Aplikasi Manajemen Toko Plastik & Kemasan. Silakan pilih menu di samping untuk mengelola data.
          </p>
        </div>
      </div>
    </div>
  )
}