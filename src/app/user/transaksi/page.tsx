'use client'

import { api } from "@/lib/axios"
import React, { useEffect, useState } from "react"
import { IUser } from "../../user/page"
import { IProduct } from "../../admin/product/page"
import { showToast } from "@/components/toast/Toast"
import { useRouter } from "next/navigation"

export default function UserCreateTransaksiPage () {

    const router = useRouter()

    const [users, setUsers] = useState<IUser[]>([])
    const [products, setProducts] = useState<IProduct[]>([])

    const [id_kasir, setIdKasir] = useState('')
    const [id_produk, setIdProduk] = useState('')
    const [jumlah, setJumlah] = useState(0)
    const [harga, setHarga] = useState(0)
    const [total, setTotal] = useState(0)
    const [metode_pembayaran, setMetodePembayaran] = useState('')
    const [status, setStatus] = useState('')

    const getUser = async () => {
        try {
            const res = await api.get('user/get-all')
            setUsers(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    const getProduct = async () => {
        try {
            const res = await api.get('product/get-all')
            setProducts(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getUser()
        getProduct()
    }, [])

    useEffect(() => {
        setTotal(harga * jumlah)
    }, [harga, jumlah])

    const handleProduct = (id: string) => {
        setIdProduk(id)
        const product = products.find(product => product.id == Number(id))
        if(product){
            setHarga(product.harga)
        }
    }

    const onSubmit = async (e: React.SubmitEvent) => {

        e.preventDefault()

        try {
            const body = {
                id_kasir,
                id_produk,
                jumlah,
                harga,
                total,
                metode_pembayaran,
                status
            }
            const res = await api.post('transaksi/create', body)
            router.push('/user/transaksi')
            showToast(res.data.message, 'success')
        } catch (error : any) {
           showToast(error.response.data.message, 'danger')
        }
    }

    return (
        <div>
            <h4>Input Transaksi</h4>
            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Produk</label>
                            <select className="form-control"
                                onChange={(e)=>handleProduct(e.target.value)}
                                defaultValue=""
                            >
                                <option disabled value="">Pilih Produk</option>
                                {products.map(product=>{
                                    return(
                                        <option
                                            key={product.id}
                                            value={product.id}
                                        >
                                            {product.name}
                                        </option>
                                    )
                                })}
                            </select>
                        </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Harga</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={harga}
                                    readOnly
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Jumlah Beli</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={jumlah}
                                    onChange={(e)=>setJumlah(Number(e.target.value))}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Total Pembayaran</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={total}
                                    readOnly
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Metode Pembayaran</label>
                                <select
                                    className="form-control"
                                    onChange={(e)=>setMetodePembayaran(e.target.value)}
                                    defaultValue=""
                                >
                                    <option disabled value="">Pilih Pembayaran</option>
                                    <option value="CASH">Cash</option>
                                    <option value="QRIS">QRIS</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Status</label>
                                <select className="form-control"
                                    onChange={(e)=>setStatus(e.target.value)}
                                    defaultValue=""
                                >
                                    <option disabled value="">Status Pembayaran</option>
                                    <option value="BERHASIL">BEHASIL</option>
                                    <option value="MENUNGGU">MENUNGGU</option>
                                    <option value="DIBATALKAN">DIBATALKAN</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Kasir</label>
                                <select className="form-control"
                                    onChange={(e)=>setIdKasir(e.target.value)}
                                    defaultValue=""
                                >
                                    <option disabled value="">Nama Kasir</option>
                                    {users.map(user=>{
                                        return(
                                            <option
                                                key={user.id}
                                                value={user.id}
                                            >
                                                {user.username}
                                            </option>
                                        )
                                    })}
                                </select>
                            </div>
                        <button type="submit" className="btn btn-primary">Simpan</button>
                    </form>
                </div>
            </div>
        </div>
    )

}