'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export interface ICategory {
    id: number
    name: string
    description: string
}

export default function CategoryPage () {
    
    const [data, setData] = useState<ICategory[]>([])

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('category/get-all')
            setData(res.data)
        } catch (error) {
            console.log(error) 
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Are you sure?')

        if (isAgree){
           try {
            const res = await api.delete(`category/delete/${id}`)
            showToast(res.data.message, 'success')
            getData()
           } catch (error: any) {
            showToast(error.response.data.message,'danger')
           }
        }
    }

    return  (
        <div>
            <div className="d-flex justify-content-between">
            <h4>Data Category</h4>
            <Link href={'/admin/category/create'}>
                <button type="button" className="btn btn-primary">Tambah Category</button>
            </Link>
            </div>
            <table className="table table-hover  mt-4 table-striped">
                <thead>
                    <tr>
                        <td>Nama kategori</td>
                        <td>Description</td>
                        <td>Aksi</td>
                    </tr>
                </thead>
                <tbody>
                    {data.map(d =>{
                        return (
                            <tr key={d.id}>
                                <td>{d.name}</td>
                                <td>{d.description}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Link href={`/admin/category/edit?id=${d.id}`}>
                                        <button type="button" className="btn btn-warning">Edit</button>
                                        </Link>
                                        <button onClick={() => deleteData(d.id)} type="button" className="btn btn-danger">Delete</button>
                                    </div>
                                </td>
                            </tr>

                        )
                    })
                    }
                </tbody>
            </table>
        </div>
    )
}