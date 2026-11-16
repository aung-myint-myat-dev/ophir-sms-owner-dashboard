import { useEffect } from "react";
import Card from "../../Components/Ui/Card";
import AdminLayout from "../../Layouts/AdminLayout";
import FinanceLineChart from "./Components/FinanceLineChart";
import MonthlyRegisteredCompaniesBarChart from "./Components/MonthlyRegisteredCompaniesBarChart";
import PackageUsageDonutChart from "./Components/PackageUsageDonutChart";
import Stat from "./Components/Stat";
import { BiBuilding, BiCalendarX, BiCreditCard, BiPackage, BiPlusCircle, BiSolidBox, BiTimeFive } from "react-icons/bi";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";


export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()

  const stats = [
    { label: "Total Companies", value: 10, href: "/admin/companies", icon: BiBuilding },
    { label: "Total Plans", value: 10, href: "/admin/plans", icon: BiCreditCard },
    { label: "Total Modules", value: 10, href: "/admin/modules", icon: BiSolidBox },
    { label: "Total Packages", value: 10, href: "/admin/packages", icon: BiPackage },
  ]

  const subscriptions = [
    { label: "New Subscriptions", value: 12 },
    { label: "Expiring Soon", value: 9 },
    { label: "Expired", value: 6 },
  ]

  useEffect(() => {
    setBreadcrumbs([
      { label: "Dashboard" },
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <div className="grid grid-cols-12 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="col-span-3">
            <Stat stat={stat} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4 items-stretch mt-4">
        <div className="col-span-9">
          <MonthlyRegisteredCompaniesBarChart />
        </div>

        <div className="col-span-3 h-full min-h-0">
          <Card
            title="Subscriptions"
            description="Overview subscriptions"
            className="h-full flex flex-col"
          >
            <ul className="mt-3 flex flex-1 flex-col">
              {subscriptions.map((sub, index) => (
                <li
                  key={sub.label}
                  className={`flex flex-1 items-center justify-between px-2 py-3 ${index !== subscriptions.length - 1
                    ? "border-b border-border/60"
                    : ""
                    }`}
                >
                  <div className="space-y-1">
                    <h2 className="text-xs font-medium text-muted-foreground">
                      {sub.label}
                    </h2>

                    <p
                      className={`text-2xl font-bold tracking-tight tabular-nums ${sub.label === "Expired"
                        ? "text-rose-500"
                        : sub.label === "Expiring Soon"
                          ? "text-amber-600"
                          : "text-primary"
                        }`}
                    >
                      {sub.value}
                    </p>
                  </div>

                  <div
                    className={`flex size-[38px] items-center justify-center rounded-lg ${sub.label === "Expired"
                      ? "bg-rose-500/10 text-rose-500"
                      : sub.label === "Expiring Soon"
                        ? "bg-amber-500/10 text-amber-600"
                        : "bg-primary/10 text-primary"
                      }`}
                  >
                    {sub.label === "Expired" ? (
                      <BiCalendarX size={19} />
                    ) : sub.label === "Expiring Soon" ? (
                      <BiTimeFive size={19} />
                    ) : (
                      <BiPlusCircle size={19} />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 items-stretch mt-4">
        <div className="col-span-4">
          <PackageUsageDonutChart />
        </div>

        <div className="col-span-8">
          <FinanceLineChart />
        </div>
      </div>
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>