import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { BiPlus, BiSearch } from "react-icons/bi";

import PageHeader from "../../Components/App/PageHeader";
import Button from "../../Components/Ui/Button";
import Input from "../../Components/Ui/Input";
import Select, { SelectOption } from "../../Components/Ui/Select";
import AdminLayout from "../../Layouts/AdminLayout";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";

import useList from "./hooks/use-list";
import DataTable from "./components/data-table";
import Create from "./Create";
import Edit from "./Edit";
import { CONTRACT_STATUSES } from "./libs/constants";
import Modal from "../../Components/Ui/Modal";
import { formatCurrency, formatDate } from "../../lib/utils";

export default function Index() {
  const { setBreadcrumbs } = useBreadcurmbs();

  const {
    data,
    search,
    loading,
    setSearch,
    filteredStatus,
    setFilteredStatus,
    cancelContract,
    setCancelContract,
    cancelling,
    confirmCancellation,
    handleDelete,
    refetch,
  } = useList();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingContractId, setEditingContractId] = useState(null);

  useEffect(() => {
    setBreadcrumbs([{ label: "Contracts" }]);

    return () => setBreadcrumbs([]);
  }, [setBreadcrumbs]);

  const handleView = (id) => {
    router.visit(`/admin/contracts/${id}`);
  };

  const handlePrint = (id) => {
    router.visit(`/admin/contracts/${id}/print`);
  };

  const handleCreateSuccess = async () => {
    await refetch();
    setShowCreateForm(false);
  };

  const handleEditSuccess = async () => {
    await refetch();
    setEditingContractId(null);
  };

  const handleStatusChange = (event) => {
    setFilteredStatus(event.target.value);
  };

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
  };

  const handleCancelContract = (contract) => {
    setCancelContract(contract)
  }

  return (
    <>
      <PageHeader
        title="Contracts"
        description="View and manage school contracts."
      />

      <div className="mt-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex w-full max-w-md items-center gap-3">
            <div className="w-full max-w-sm">
              <Input
                leftIcon={BiSearch}
                value={search}
                onChange={handleSearchChange}
                placeholder="Search contracts..."
              />
            </div>

            <div className="w-40 shrink-0">
              <Select
                value={filteredStatus}
                onChange={handleStatusChange}
                aria-label="Filter contracts by status"
              >
                <SelectOption value="all">All</SelectOption>

                {CONTRACT_STATUSES.map((status) => (
                  <SelectOption key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectOption>
                ))}
              </Select>
            </div>
          </div>

          <Button
            icon={BiPlus}
            onClick={() => setShowCreateForm(true)}
          >
            Add Contract
          </Button>
        </div>

        <DataTable
          data={data}
          loading={loading}
          onView={handleView}
          onPrint={handlePrint}
          onEdit={setEditingContractId}
          onCancel={handleCancelContract}
          onDelete={handleDelete}
        />
      </div>

      {showCreateForm && (
        <Create
          isOpen
          onClose={() => setShowCreateForm(false)}
          onSuccess={handleCreateSuccess}
        />
      )}

      {editingContractId !== null && (
        <Edit
          id={editingContractId}
          isOpen
          onClose={() => setEditingContractId(null)}
          onSuccess={handleEditSuccess}
        />
      )}

      {cancelContract !== null && (
        <Modal
          open
          onClose={() => !cancelling && setCancelContract(null)}
          title="Cancel Contract"
          description="Confirm cancellation to generate an invoice for the fee configured on this contract."
          footer={<><Button type="button" variant="outline" onClick={() => setCancelContract(null)} disabled={cancelling}>Keep Contract</Button><Button type="button" variant="destructive" onClick={confirmCancellation} disabled={cancelling}>{cancelling ? "Cancelling…" : "Confirm Cancellation"}</Button></>}
        >
          {cancelContract && <dl className="grid gap-4 sm:grid-cols-2">
            <Info label="Contract Number" value={`#${cancelContract.id}`} />
            <Info label="Cancellation Fee" value={`${formatCurrency(cancelContract.cancellation_fee)} MMK`} />
            <Info label="Contract Start Date" value={formatDate(cancelContract.start_date)} />
            <Info label="Contract End Date" value={formatDate(cancelContract.end_date)} />
          </dl>}
        </Modal>
      )}
    </>
  );
}

function Info({ label, value }) {
  return <div className="space-y-1"><dt className="text-xs font-medium text-muted-foreground">{label}</dt><dd className="rounded-lg border bg-muted/30 px-3 py-2 text-sm font-medium">{value || "—"}</dd></div>;
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;