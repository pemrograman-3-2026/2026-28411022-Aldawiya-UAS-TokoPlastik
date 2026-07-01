'use client'
import { api, baseURL } from "@/lib/axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { showToast } from "@/components/toast/Toast";
import { ICategory } from "../category/page";

export interface IProduct {
    id: number
    name: string
    harga: number
    id_kategori: number
    image: string
    description: string
    stok: number
    created_at: string
    updated_at: string
    kategori: ICategory
}

export default function AdminProductPage () {

    const [products, setProducts] = useState<IProduct[]>([])

    const getData = async () => {
        try {
            const res = await api.get('product/get-all')
            setProducts(res.data)
        } catch (error) {
           console.log(error) 
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Are you sure?')

        if (isAgree){
           try {
            const res = await api.delete(`product/delete/${id}`)
            showToast(res.data.message, 'success')
            getData()
           } catch (error: any) {
            showToast(error.response.data.message, 'danger')
           }
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div>
            <div className="d-flex justify-content-between">
                <h4>Data Product</h4>
                <Link href={'/admin/product/create'}>
                    <button type="button" className="btn btn-primary">Tambah Product</button>
                </Link>
            </div>

            <table className="table table-hover mt-4 table-striped">
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Harga</td>
                        <td>Kategori</td>
                        <td>Image</td>
                        <td>Description</td>
                        <td>Stok</td>
                        <td>Aksi</td>
                    </tr>
                </thead>

                <tbody>
                    {products.map(product => {
                        return(
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>{product.harga}</td>
                                <td>{product.kategori?.name}</td>
                                <td>
                                    <Image 
                                        width={100} 
                                        height={100}
                                        src={`${baseURL}/image/${product.image}`} 
                                        alt={product.name}
                                        unoptimized
                                    />
                                </td>
                                <td>{product.description}</td>
                                <td>{product.stok}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Link href={`/admin/product/edit?id=${product.id}`}>
                                            <button type="button" className="btn btn-warning">Edit</button>
                                        </Link>
                                        <button onClick={() => deleteData(product.id)} type="button" className="btn btn-danger">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}