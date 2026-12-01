import { useEffect, useMemo, useState } from "react";
import { BiBuilding, BiMoney, BiPackage } from "react-icons/bi";
import { LiaFileContractSolid } from "react-icons/lia";
import AdminLayout from "../../Layouts/AdminLayout";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import { schools } from "../../Database/schools";
import { contracts } from "../../Database/contracts";
import { packages } from "../../Database/packages";
import { payments } from "../../Database/payments";
import { hasSchoolSoftwareAccess } from "../Contracts/libs/utils";
import { CONTRACT_RENEWAL_NOTICE_DAYS } from "../Contracts/libs/constants";
import MonthlyRegisteredSchoolsBarChart from "./Components/MonthlyRegisteredSchoolsBarChart";
import PackageUsageDonutChart from "./Components/PackageUsageDonutChart";
import Stat from "./Components/Stat";

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs();
  const activeSchools = useMemo(
    () => schools.filter((school) => hasSchoolSoftwareAccess(school.id)).length,
    [],
  );
  const activeContracts = contracts.filter((contract) => contract.status === "active");
  const daysUntil = (date) => Math.floor((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today()}T00:00:00Z`)) / 86400000);
  const expiringContracts = activeContracts.filter((contract) => {
    const days = daysUntil(contract.end_date);
    return days >= 0 && days <= CONTRACT_RENEWAL_NOTICE_DAYS;
  }).length;
  const totalIncome = payments
    .filter((payment) => payment.status === "completed")
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  const stats = [
    {
      label: "Total Schools",
      value: schools.length,
      href: "/admin/schools",
      icon: BiBuilding,
      subValues: [
        { label: "Active", value: activeSchools, color: "green" },
        { label: "Inactive", value: schools.length - activeSchools, color: "gray" },
      ],
    },
    {
      label: "Total Contracts",
      value: contracts.length,
      href: "/admin/contracts",
      icon: LiaFileContractSolid,
      subValues: [
        { label: "Active", value: activeContracts.length, color: "green" },
        { label: "Deadline", value: expiringContracts, color: "orange" },
        { label: "Expired", value: contracts.filter((contract) => contract.status === "expired").length, color: "gray" },
        { label: "Cancelled", value: contracts.filter((contract) => contract.status === "cancelled").length, color: "red" },
      ],
    },
    { label: "Total Packages", value: packages.length, href: "/admin/packages", icon: BiPackage },
    { label: "Total Income", value: totalIncome, href: "/admin/payments", icon: BiMoney, suffix: "MMK", currency: true },
  ];

  useEffect(() => {
    setBreadcrumbs([{ label: "Dashboard" }]);
    return () => setBreadcrumbs([]);
  }, [setBreadcrumbs]);


  return (
    <div className="space-y-5 sm:space-y-4">
      <section aria-label="Dashboard overview" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => <Stat key={stat.label} stat={stat} />)}
      </section>

      <section aria-label="Registration and package charts" className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-8">
        <div className="min-w-0 xl:col-span-5">
          <MonthlyRegisteredSchoolsBarChart />
        </div>
        <div className="min-w-0 xl:col-span-3">
          <PackageUsageDonutChart />
        </div>
      </section>

      <p className="text-sm text-center text-muted-foreground pt-4">Develop by Ophir IT Solution</p>
    </div>
  );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;
