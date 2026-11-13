import AdminLayout from "../../Layouts/AdminLayout";
import Stat from "./Components/Stat";
import { BiBuilding, BiCreditCard, BiPackage, BiSolidBox } from "react-icons/bi";


export default function Index() {
  const stats = [
    { label: "Total Modules", value: 10, href: "/admin/modules", icon: BiSolidBox },
    { label: "Total Companies", value: 10, href: "/admin/companies", icon: BiBuilding },
    { label: "Total Packages", value: 10, href: "/admin/packages", icon: BiPackage },
    { label: "Total Plans", value: 10, href: "/admin/plans", icon: BiCreditCard },
  ]
  return (
    <AdminLayout>
      <div className="grid grid-cols-12 gap-2">
        {stats.map((stat, index) => (
          <div key={index} className="col-span-3">
            <Stat stat={stat} />
          </div>
        ))}
      </div>
    </AdminLayout>
  )
}