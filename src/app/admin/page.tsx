'use client'

import React from 'react'
import { useRouter } from 'next/navigation'

export default function AdminDashboard() {
  const router = useRouter()

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 bg-primary text-white p-5 mb-4 rounded-3">
        <div className="card-body">
          <h1 className="fw-bold mb-2">Selamat Datang, Admin chan ^ . ^! 👋</h1>
          <p className="lead opacity-75">
            Aplikasi Manajemen Toko Plastik & Kemasan Alda Chan. Silakan pilih menu di bawah untuk mengelola data.
          </p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm h-100 border-0 p-4">
            <div className="card-body d-flex flex-col justify-content-between">
              <div>
                <h4 className="fw-bold text-dark mb-2">📦 Kelola Produk</h4>
                <p className="text-muted">Tambah, edit, hapus, atau pantau stok produk plastik toko Anda.</p>
              </div>
              
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm h-100 border-0 p-4">
            <div className="card-body d-flex flex-col justify-content-between">
              <div>
                <h4 className="fw-bold text-dark mb-2">🗂️ Kategori Plastik</h4>
                <p className="text-muted">Atur pembagian kategori barang (Kresek, PE, Mika, Wrapping, dll).</p>
              </div>
             
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}