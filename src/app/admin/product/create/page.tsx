'use client'
import { api } from "@/lib/axios"
import React, { useEffect, useState } from "react"
import { showToast } from "@/components/toast/Toast"
import { useRouter } from "next/navigation"

export default function AdminCreateProductPage () {
    const router = useRouter()
    const [categorys, setCategorys] = useState<any[]>([])
    const [name, setName] = useState('')
    const [harga, setHarga] = useState(0)
    const [id_kategori, setid_kategori] = useState('')
    const [image, setImage] = useState<File | null>(null)
    const [stok, setStok] = useState(0)
    const [description, setDescription] = useState('')

    const getCategory = async () => {
        try {
            const res = await api.get('category/get-all')
            // Antisipasi jika data dibungkus oleh backend ke dalam array langsung atau objek .data
            const cleanData = Array.isArray(res.data) ? res.data : (res.data?.data || [])
            setCategorys(cleanData)
        } catch (error) {
            console.log("Gagal memuat kategori:", error)
        }
    }

    useEffect(() => {
        getCategory()
    }, [])

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()

        if (!id_kategori) {
            showToast('Mohon pilih kategori terlebih dahulu', 'danger')
            return
        }

        if (!image) {
            showToast('Mohon pilih gambar', 'danger')
            return
        }

        try {
            const formData = new FormData()
            // Menyesuaikan kunci body parameter dengan Prisma Controller backend Anda
            formData.append('name', name)
            formData.append('harga', harga.toString())
            formData.append('id_kategori', id_kategori)
            formData.append('stok', stok.toString())
            formData.append('description', description)
            formData.append('image', image)

            // Mengirim data ke rute '/product' sesuai setelan index.js backend
            const res = await api.post('product/create', formData)
            showToast(res.data.message || "Product created successfully", 'success')
            router.push('/admin/product')
        } catch (error: any) {
            console.log("Error detail backend:", error.response?.data || error.message)
            showToast('Gagal menyimpan produk, periksa kembali inputan Anda', 'danger')
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>)=> {
        const fileSelected = e.target.files ? e.target.files[0] : null
        setImage(fileSelected)
    }

    return (
        <div className="container-fluid py-4" style={{ paddingBottom: '120px' }}>
            <h4 className="fw-bold mb-4">Input Product</h4>
            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Name</label>
                            <input
                                type="text"
                                className="form-control"
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Price (Harga)</label>
                            <input
                                type="number"
                                className="form-control"
                                onChange={(e) => setHarga(Number(e.target.value))}
                                required
                            />
                        </div>
                        
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Category</label>
                            <select 
                                className="form-select"
                                onChange={(e) => setid_kategori(e.target.value)}
                                defaultValue=""
                                required
                            >
                                <option value="" disabled>Select Category</option>
                                {categorys.map((category, index) => {
                                    const optId = category.id_kategori || category.id;
                                    const optName = category.nama_kategori || category.name || category.name_kategori;
                                    
                                    return (
                                        <option key={optId || index} value={optId}>
                                            {optName}
                                        </option>
                                    )
                                })}
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Poster Image</label>
                            <input
                                type="file"
                                className="form-control"
                                accept="image/*"
                                onChange={handleFileChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Description</label>
                            <textarea 
                                className="form-control"
                                rows={3}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            ></textarea>
                        </div>
                        <div className="mb-4">
                            <label className="form-label small fw-semibold">Stok</label>
                            <input
                                type="number"
                                className="form-control"
                                onChange={(e) => setStok(Number(e.target.value))}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-100 py-2">Save Product</button>
                    </form>
                </div>
            </div>
        </div>
    )
}