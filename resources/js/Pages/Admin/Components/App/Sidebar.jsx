import { BiBox, BiBuilding, BiCard, BiChart, BiCreditCard, BiDollar, BiGrid, BiLayout, BiPackage, BiSolidDashboard, BiUser } from "react-icons/bi"
import NavGroup from "./NavGroup"
import { TbFileInvoice } from "react-icons/tb"
import { MdEventRepeat } from "react-icons/md"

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
    },
    {
      title: "Finance Management",
      children: [
        { name: "Subscriptions", href: "/admin/subscriptions", icon: MdEventRepeat },
        { name: "Invoices", href: "/admin/invoices", icon: TbFileInvoice },
        { name: "Payments", href: "/admin/payments", icon: BiDollar }
      ]
    }
  ]
  return (
    <aside className="h-full min-h-0 overflow-y-auto overflow-x-hidden space-y-2 hide-scrollbar">
      <div className="flex items-center gap-2.5 px-3 py-3 mb-2">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <BiLayout size={20} />
        </div>

        <div className="min-w-0">
          <h1 className="text-sm font-bold tracking-tight text-foreground leading-tight">
            Ophir Business
          </h1>
          <p className="text-[10px] text-muted-foreground">
            Admin Dashboard
          </p>
        </div>
      </div>
      {navGroups.map((group, index) => (
        <NavGroup key={index} group={group} />
      ))}
    </aside>
  )
}