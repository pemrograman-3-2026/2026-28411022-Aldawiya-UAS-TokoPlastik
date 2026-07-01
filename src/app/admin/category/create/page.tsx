'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import { useRouter } from "next/navigation"
import React, { useState } from "react"

export default function CreateCategoryPage () {
    const router = useRouter()
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
            const  res = await api.post('category/create', {
                name,
                description
            })
            showToast(res.data.message, 'success')
        } catch (error: any) {
            showToast(error.response.data.message, 'danger')
        }
    }

    return (
        <div>
            <h4>input category</h4>
            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Nama Kategori</label>
                            <input
                            type="text"
                            name="name"
                            className="form-control form-control-sm py-2"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Description</label>
                            <input
                            type="text"
                            name="description"
                            className="form-control form-control-sm py-2"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            />
                        </div >
                        <div className="d-flex gap-2 mt-4">
                            <button type="submit" className="btn btn-primary">Save</button>
                            <button type="button" className="btn btn-light px-4" onClick={() => router.push('/admin/category')}>Kembali</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}