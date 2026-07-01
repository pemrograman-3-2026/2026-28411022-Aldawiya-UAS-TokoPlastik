import { Headset, LayoutDashboard, Projector } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/category", icon: Headset, label: "Category" },
  { to: "/admin/product", icon: Projector, label: "Product" },
];

export type IMenu = typeof adminMenu[0]