import { createColumnHelper } from "@tanstack/react-table"

const columnHelper = createColumnHelper()

export const subscriptionHistoryColumns = columnHelper.columns([

  columnHelper.display({
    id: 'id',
    header: () => <p className="text-center max-w-max">Id</p>,
    cell: ({ row }) => <p className="text-center max-w-max">#{row.index + 1}</p>
  }),

  columnHelper.accessor('moduleName', {
    header: "Module Name",
  }),

  columnHelper.accessor('packageName', {
    header: "Package Name",
  }),

  columnHelper.accessor('planName', {
    header: "Plan Name",
  }),

  columnHelper.accessor('price', {
    header: "Price",
  }),

  columnHelper.accessor('discount', {
    header: "Discount",
  }),

  columnHelper.accessor('total', {
    header: "Total Price",
  }),
])