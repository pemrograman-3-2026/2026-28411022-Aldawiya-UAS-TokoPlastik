import { LayoutDashboard, ListSortDescending, ShoppingBasket, ShoppingCart } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/category", icon: ListSortDescending, label: "Category" },
  { to: "/admin/product", icon: ShoppingBasket, label: "Product" },
  { to: "/admin/transaksi", icon: ShoppingCart, label: "Transaksi" }
];

export type IMenu = typeof adminMenu[0]