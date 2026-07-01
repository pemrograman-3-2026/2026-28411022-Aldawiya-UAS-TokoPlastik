'use client'

import { api } from "@/lib/axios";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface ITransaksi {
    id: number
    jumlah: number
    harga: number
    total: number
    metode_pembayaran: string
    status: string
    created_at: string
    updated_at: string

    produk: {
        id: number
        name: string
    }

    kasir: {
        id: number
        username: string
    }
}

export default function TransactionPage () {

    const [transaksis, setTransaksis] = useState<ITransaksi[]>([])

    const getData = async () => {
        try {
            const res = await api.get('transaksi/get-all')
            setTransaksis(res.data)
        } catch (error) {
           console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div>
            <div className="d-flex justify-content-between">
                <h4>Data Transaksi</h4>
            </div>

            <table className="table table-hover mt-4 table-striped">
                <thead>
                    <tr>
                        <td>Produk</td>
                        <td>Kasir</td>
                        <td>Harga</td>
                        <td>Jumlah</td>
                        <td>Total</td>
                        <td>Metode Pembayaran</td>
                        <td>Status</td>
                    </tr>
                </thead>

                <tbody>
                    {transaksis.map(transaksi => {
                        return(
                            <tr key={transaksi.id}>
                                <td>{transaksi.produk?.name}</td>
                                <td>{transaksi.kasir?.username}</td>
                                <td>{transaksi.harga}</td>
                                <td>{transaksi.jumlah}</td>
                                <td>{transaksi.total}</td>
                                <td>{transaksi.metode_pembayaran}</td>
                                <td>{transaksi.status}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}