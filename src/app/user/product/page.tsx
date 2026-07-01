'use client'
import { api, baseURL } from "@/lib/axios"
import { useEffect, useState } from "react"
import Image from "next/image"
import { IProduct } from "@/app/admin/product/page"

export default function UserDashboardPage () {

    const [products, setProducts] = useState<IProduct[]>([])

    const getData = async () => {
        try {
            const res = await api.get('product/get-all')
            setProducts(res.data)
        } catch (error) {
            console.log(error)
        }
    } 

    useEffect (() => {
        getData()
    }, [])

    return (
        <div>
            {/* PERBAIKAN: Ditambahkan g-4 agar memberikan jarak otomatis (spacing) atas, bawah, kiri, kanan antar kolom */}
            <div className="row g-4">
                {products.map(product => (
                    <div key={product.id} className="col-md-4 col-sm-6 col-xs-12">
                        {/* PERBAIKAN: Ditambahkan mb-4 agar memiliki margin bawah ekstra dan shadow-sm agar visualnya lebih rapi */}
                        <div className="card h-100 shadow-sm border-0">
                            <Image
                                unoptimized
                                alt=""
                                src={`${baseURL}/image/${product.image}`}
                                width={400}
                                height={297}
                                className="card-img-top object-fit-cover"
                            />
                            <div className="card-body">
                                <h5 className="card-title fw-bold text-dark">{product.name}</h5>
                                <p className="card-text text-muted small">{product.kategori?.name || product.kategori?.name}</p>
                                <div className="d-flex gap-1 mt-3">
                                    <button className="btn btn-primary px-3">Detail</button>
                                    <button className="btn btn-warning px-3 text-white fw-semibold">Beli</button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}   
            </div>
        </div>
    )
}