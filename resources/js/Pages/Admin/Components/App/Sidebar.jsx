import { BiBox, BiBuilding, BiBuildingHouse, BiCard, BiChart, BiCreditCard, BiDollar, BiGrid, BiLayout, BiLogOut, BiMoney, BiPackage, BiSolidDashboard, BiUser } from "react-icons/bi"
import NavGroup from "./NavGroup"
import { TbFileInvoice } from "react-icons/tb"
import { PiBuildingApartment } from "react-icons/pi"
import { LiaFileContractSolid } from "react-icons/lia"
import { route } from "ziggy-js"
import Button from "../Ui/Button"
import { IoLogOutOutline } from "react-icons/io5"
import { router } from "@inertiajs/react"

export default function Sidebar() {
  const navGroups = [
    {
      title: "Overview",
      children: [
        { name: "Dashboard", href: "/admin/dashboard", icon: BiChart },
      ]
    },
    {
      title: "Customers Management",
      children: [
        { name: "Schools", href: "/admin/schools", icon: PiBuildingApartment },
        { name: "Users", href: "/admin/users", icon: BiUser },
      ]
    },
    {
      title: "Business Management",
      children: [
        { name: "Packages", href: "/admin/packages", icon: BiPackage },
        { name: "Contracts", href: "/admin/contracts", icon: LiaFileContractSolid },
      ]
    },
    {
      title: "Finance Management",
      children: [
        { name: "Invoices", href: "/admin/invoices", icon: TbFileInvoice },
        { name: "Payments", href: "/admin/payments", icon: BiDollar }
      ]
    }
  ]
  return (
    <aside className="relative h-full min-h-0 overflow-y-auto overflow-x-hidden space-y-2 hide-scrollbar">
      <div className="flex items-center gap-2.5 px-3 py-3 mb-2">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <PiBuildingApartment size={20} />
        </div>

        <div className="min-w-0">
          <h1 className="text-sm font-bold tracking-tight text-foreground leading-tight">
            School Management
          </h1>
        </div>
      </div>
      {navGroups.map((group, index) => (
        <NavGroup key={index} group={group} />
      ))}

      <div role="button" onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        router.get(route("admin.profile"))
      }} className="absolute w-full bottom-0 left-0 bg-primary h-16 text-primary-foreground rounded-xl flex items-center justify-between p-4">
        <div className="size-8 text-primary flex items-center justify-center rounded-md bg-card">
          <BiUser />
        </div>
        <div>
          <h2 className="text-sm font-semibold">U Aung Kyaw</h2>
          <p className="text-xs">Admin</p>
        </div>
        <button className="hover:text-red-200 transition-colors">
          <IoLogOutOutline size={20} />
        </button>
      </div>
    </aside>
  )
}
