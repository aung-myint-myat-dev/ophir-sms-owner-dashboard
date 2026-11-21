import { useEffect } from "react";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import PageHeader from "../../Components/App/PageHeader";
import AdminLayout from "../../Layouts/AdminLayout";
import Input from "../../Components/Ui/Input";
import { BiSearch } from "react-icons/bi";
import useSubscriptionList from "./hooks/use-subscription-list";
import SubscriptionTable from "./components/SubscriptionTable";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs()
  const {
    subscriptions,
    loading,
    search,

    setSearch,

  } = useSubscriptionList()

  /**
   * PAGE BREADCRUMBS SETUP
   */
  useEffect(() => {
    setBreadcrumbs([
      { label: "Subscriptions" }
    ])

    return () => setBreadcrumbs([])
  }, [setBreadcrumbs])

  return (
    <>
      <PageHeader
        title="Subscriptions"
        description="View your subscritions list here."
      />

      <div className="mt-6">
        {/* Table action bar */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Filter search input */}
          <div className="w-full max-w-sm">
            <Input leftIcon={BiSearch} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search subscription by company name..." />
          </div>
        </div>

        {/* Subscription Table */}
        <SubscriptionTable
          subscriptions={subscriptions}
          loading={loading} />
      </div>
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>
