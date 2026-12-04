import { useEffect } from "react";
import PageHeader from "../../Components/App/PageHeader";
import AdminLayout from "../../Layouts/AdminLayout";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import useSchoolDetail from "./hooks/use-school-detail";
import { SCHOOL_INFORMATION_FIELDS } from "./libs/constants";
import DetailSkeleton from "./components/detail-skeleton";
import { displayValue } from "./libs/utils";
import Card from "../../Components/Ui/Card";
import ContractBillingSections from "./components/contract-billing-sections";
import Badge from "../../Components/Ui/Badge";
import { hasSchoolSoftwareAccess } from "../Contracts/libs/utils";
import Button from "../../Components/Ui/Button";

export default function View({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs();
  const { school, loading, notFound } = useSchoolDetail(id);

  /**
   * Page Breadcrumb Setup
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Schools", href: "/admin/schools" },
      ...(school ? [{ label: school.name }] : []),
    ]);

    return () => setBreadcrumbs([]);
  }, [school, setBreadcrumbs]);

  const title = school?.name ?? (notFound ? "School Not Found" : "Loading...");

  return (
    <>
      <PageHeader
        title={title}
        description={school ? "View school information." : notFound ? "The requested school could not be found." : "Loading school details..."}
      />

      <div className="mt-6 space-y-8">
        {loading ? (
          <DetailSkeleton fields={SCHOOL_INFORMATION_FIELDS} />
        ) : notFound ? (
          <Card>
            No school was found for ID {String(id ?? "—")}.
          </Card>
        ) : school ? (
          <>
            <div className="grid gap-5 md:grid-cols-2">
              {/* School Information */}
              <section className="space-y-4 rounded-xl border border-border p-4 bg-muted/10">
                <h2 className="text-lg font-semibold text-primary">
                  School Information
                </h2>

                <div className="flex flex-col gap-4">
                  <Info label="Address" value={school.address} />
                  <Info label="Email" value={school.email} />
                  <Info label="Phone" value={school.phone_number} />
                  <Info label="Website" value="www.example-school.com" />
                </div>
              </section>

              {/* User Information */}
              <section className="space-y-4 rounded-xl border border-border p-4 bg-muted/10">
                <h2 className="text-lg font-semibold text-primary">
                  User Information
                </h2>

                {school.user ? (
                  <div className="flex flex-col gap-4">
                    <Info label="Name" value={school.user.name} />
                    <Info label="Email" value={school.user.email} />
                    <Info label="Phone" value={school.user.phone_number} />
                    <Info label="Position" value={school.user.position ?? 'Manager'} />
                  </div>
                ) : (
                  <div className="flex min-h-[220px] flex-col items-center justify-center gap-3">
                    <p className="text-sm text-muted-foreground">
                      No user assigned to this school yet.
                    </p>

                    <Button onClick={() => alert("hello")}>
                      Add User
                    </Button>
                  </div>
                )}
              </section>
            </div>
            <ContractBillingSections key={school.id} schoolId={school.id} schoolName={school.name} />
          </>
        ) : null}
      </div>
    </>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>

      <p className="mt-1 text-sm font-semibold text-gray-900">
        {value || "—"}
      </p>
    </div>
  );
}

View.layout = (page) => <AdminLayout>{page}</AdminLayout>;
