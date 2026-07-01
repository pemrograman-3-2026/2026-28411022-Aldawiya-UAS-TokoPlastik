import { LayoutDashboard, Projector, ShoppingBasket, ShoppingCart } from "lucide-react";

export const userMenu = [
  { to: "/user", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/user/product", icon: ShoppingBasket, label: "Product" },
  { to: "/user/transaksi", icon: ShoppingCart, label: "Transaksi" }
]