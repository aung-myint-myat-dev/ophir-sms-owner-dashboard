import { BiBox, BiBuilding, BiCard, BiChart, BiCreditCard, BiGrid, BiPackage, BiUser } from "react-icons/bi"
import NavGroup from "./NavGroup"
import { Link } from "@inertiajs/react"

export default function Sidebar() {
  const navGroups = [
    {
      title: "Overview",
      children: [
        { name: "Dashboard", href: "/admin/dashboard", icon: BiChart },
      ]
    },
    {
      title: "Business Management",
      children: [
        { name: "Companies", href: "/admin/companies", icon: BiBuilding },
        { name: "Users", href: "/admin/users", icon: BiUser },
      ]
    },
    {
      title: "Resources Management",
      children: [
        { name: "Modules", href: "/admin/modules", icon: BiBox },
        { name: "Packages", href: "/admin/packages", icon: BiPackage },
        { name: "Plans", href: "/admin/plans", icon: BiCreditCard },
      ]
    }
  ]
  return (
    <aside className="h-full min-h-0 overflow-y-auto overflow-x-hidden space-y-2 hide-scrollbar">
      {navGroups.map((group, index) => (
        <NavGroup key={index} group={group} />
      ))}
    </aside>
  )
}