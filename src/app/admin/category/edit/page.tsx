'use client'

import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import React, { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"

function EditFormContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const id = searchParams.get('id') 

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')

    // 1. Mengambil detail kategori lama saat halaman dibuka
    const getCategoryDetail = async () => {
        try {
            // PERBAIKAN: Menggunakan 'category' sesuai app.use di backend index.js
            const res = await api.get(`category/get/${id}`) 
            const data = res.data
            
            if (data) {
                // Sesuai toleransi data backend Anda
                setName(data.name || data.nama_kategori || '')
                setDescription(data.description || '')
            }
        } catch (error) {
            console.log("Gagal memuat detail kategori:", error)
        }
    }

    useEffect(() => {
        if (id) getCategoryDetail()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id])

    // 2. Fungsi untuk mengirimkan perubahan data ke backend
    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            // PERBAIKAN: Kirim sebagai JSON object langsung (lebih aman untuk text tanpa file)
            const updateData = {
                name: name,
                description: description
            }

            // PERBAIKAN: URL menggunakan 'category/update/' dan method PUT sesuai router backend
            const res = await api.put(`category/update/${id}`, updateData)
            
            showToast(res.data.message || "Category updated successfully", 'success')
            router.push('/admin/category') 
        } catch (error: any) {
            console.log(error)
            showToast(error.response?.data?.message || "Gagal mengubah kategori", "danger")
        }
    }

    return (
        <div className="container-fluid py-4">
            <div className="card p-4 bg-white border-0 shadow-sm">
                <h4 className="fw-bold text-dark mb-4">Form Edit Kategori</h4>
                
                <form onSubmit={onSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Nama Kategori</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Description</label>
                        <textarea 
                            className="form-control" 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                            rows={3}
                            required 
                        ></textarea>
                    </div>

                    <div className="d-flex gap-2 mt-4">
                        <button type="submit" className="btn btn-primary px-4">Update Data</button>
                        <button type="button" className="btn btn-light px-4" onClick={() => router.push('/admin/category')}>Batal</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default function EditCategoryPage() {
    return (
        <Suspense fallback={<div className="p-4">Memuat Form Edit...</div>}>
            <EditFormContent />
        </Suspense>
    )
}