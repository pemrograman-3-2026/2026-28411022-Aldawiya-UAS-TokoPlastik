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
          <h1 className="fw-bold mb-2">Selamat Belanja di Toko Plastic Alda Chan! ✨</h1>
          <p className="lead opacity-95">
            Temukan berbagai macam plastik PE, PP, HD, mika, hingga perlengkapan packing terlengkap dengan harga terbaik.
          </p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm h-100 border-0 p-4">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <h4 className="fw-bold text-dark mb-2">🛍️ Jelajahi Produk</h4>
                <p className="text-muted">Lihat katalog plastik, mika kemasan, dan cek stok yang tersedia hari ini.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm h-100 border-0 p-4">
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <h4 className="fw-bold text-dark mb-2">📜 Riwayat Pesanan</h4>
                <p className="text-muted">Pantau status pengiriman atau lihat kembali nota pembelian plastik Anda.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}