import { useEffect, useMemo } from "react";
import { companies } from "../../Database/companies";
import AdminLayout from "../../Layouts/AdminLayout";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import Card from "../../Components/Ui/Card";
import { packagePlanStatusConfig, purchasedPackagePlans, subscriptionHistories, subscriptionStats } from "./constants";
import DataTable from "../../Components/App/DataTable/DataTable";
import { subscriptionHistoryColumns } from "./Components/DataTable/SubscriptionHistoryColumns";
import { BiPackage } from "react-icons/bi";

export default function View({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs()
  const company = useMemo(() => {
    return companies.find((company) => company.id === Number(id)) ?? null
  }, [id])

  useEffect(() => {
    setBreadcrumbs([
      { label: "Companies", href: "/admin/companies" },
      { label: company.name ?? 'Unknown' },
    ])
  }, [setBreadcrumbs])

  if (!company) return <div>No Company Found!.</div>

  return (
    <>
      <div className="flex items-stretch gap-4 min-h-0">
        <Card
          title="Company Information"
          description="Basic details and contact information."
          className="flex-1 min-h-0"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 mt-4">
            {[
              { label: "Company Name", value: company?.name },
              { label: "Email Address", value: company?.email },
              { label: "Phone Number", value: company?.phone_number },
              { label: "Address", value: company?.address },
            ].map((item) => (
              <div key={item.label} className="space-y-1.5 min-w-0">
                <p className="text-xs font-medium text-muted-foreground">
                  {item.label}
                </p>
                <p className="text-lg font-semibold break-words">
                  {item.value || "—"}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Subscription Status"
          description="Overview of company subscriptions."
          className="flex-1 min-h-0"
        >
          <div className="flex items-stretch mt-6 px-4">
            {subscriptionStats.map((item, index) => (
              <div key={item.label} className="flex flex-1 min-w-0">
                {/* VERTICAL SEPARATOR */}
                {index !== 0 && (
                  <div className="w-px bg-border mx-4 shrink-0" />
                )}

                <div className="flex-1 min-w-0 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className={`size-1.5 rounded-full shrink-0 ${item.dotClass}`} />
                    <span className="text-xs font-medium text-muted-foreground">
                      {item.label}
                    </span>
                  </div>

                  <p className={`text-2xl font-semibold tabular-nums text-${item.color}-600`}>
                    {String(item.value).padStart(2, "0")}
                  </p>

                  <p className="text-[10px] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>


      <div className="mt-8 space-y-8">
        <Card
          title="Purchased Package Plans"
          description="Company's purchased package and plans list."
        >
          <div className="mt-4 space-y-3">
            {purchasedPackagePlans.map((item) => {
              const status = packagePlanStatusConfig[item.status];

              return (
                <div
                  key={`${item.module}-${item.packageName}`}
                  className=" flex flex-col gap-3 border-b border-dashed p-4 transition-colors hover:bg-muted/20 sm:flex-row sm:items-center "
                >
                  {/* Module */}
                  <div className=" flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-semibold text-primary ">
                    {item.module}
                  </div>

                  {/* Package Information */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {item.packageName}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.planName} Plan
                    </p>
                  </div>

                  {/* Expiration Date */}
                  <div className="shrink-0 sm:w-36">
                    <p className="text-[10px] text-muted-foreground">
                      Expiration Date
                    </p>

                    <p className="mt-1 text-xs font-medium">
                      {item.expireAt ?? "No expiration date"}
                    </p>
                  </div>

                  {/* Status */}
                  <div className="shrink-0 sm:w-28 sm:text-right">
                    <p className="text-[10px] text-muted-foreground">
                      Subscription Status
                    </p>

                    {status && (
                      <span
                        className={` mt-1 inline-flex items-center gap-1.5 text-xs font-medium ${status.className} `}
                      >
                        <span
                          className={`size-1.5 rounded-full ${status.dotClass}`}
                        />
                        {status.label}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Subscriptions Histories" description="Company subscriptions histories." className="flex flex-col gap-4">
          <div className="mt-4 space-y-3">
            {subscriptionHistories.map((sub) => (
              <div
                key={sub.id}
                className=" flex flex-col gap-3 border-b border-dashed bg-card p-4 transition-colors hover:bg-muted/20 sm:flex-row sm:items-center "
              >
                {/* Module Icon */}
                <div className=" flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ">
                  <BiPackage className="size-5" />
                </div>

                {/* Package Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {sub.moduleName} / {sub.packageName}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {sub.planName} Plan
                  </p>
                </div>

                {/* Price Details */}
                <div className="grid grid-cols-3 gap-4 sm:gap-6">
                  <div>
                    <p className="text-[10px] text-muted-foreground">Price</p>
                    <p className="mt-1 text-xs font-medium tabular-nums">
                      {sub.price.toLocaleString()} Ks
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-muted-foreground">Discount</p>
                    <p className="mt-1 text-xs font-medium text-emerald-600 tabular-nums">
                      -{sub.discount.toLocaleString()} Ks
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-muted-foreground">Total</p>
                    <p className="mt-1 text-xs font-semibold tabular-nums">
                      {sub.total.toLocaleString()} Ks
                    </p>
                  </div>
                </div>

                {/* Subscription Date */}
                <div className="shrink-0 sm:w-28 sm:text-right">
                  <p className="text-[10px] text-muted-foreground">
                    Subscribed Date
                  </p>
                  <p className="mt-1 text-xs font-medium">
                    {sub.subscribed_at ?? "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  )
}

View.layout = (page) => <AdminLayout>{page}</AdminLayout>