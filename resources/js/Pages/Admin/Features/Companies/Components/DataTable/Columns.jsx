import { createColumnHelper } from "@tanstack/react-table"
import DropdownMenu, { DropdownMenuItem } from "../../../../Components/Ui/DropdownMenu"
import Button from "../../../../Components/Ui/Button"
import { BiDotsHorizontal } from "react-icons/bi"
import { Link } from "@inertiajs/react"

const columnHelper = createColumnHelper()

export const columns = columnHelper.columns([
  columnHelper.display({
    id: 'id',
    header: () => <p className="text-center max-w-max">Id</p>,
    cell: ({ row }) => <p className="text-center max-w-max">#{row.index + 1}</p>
  }),
  columnHelper.accessor('name', {
    header: "Company Name",
  }),
  columnHelper.accessor('email', {
    header: "Email"
  }),
  columnHelper.accessor('address', {
    header: "Address"
  }),
  columnHelper.accessor('phone_number', {
    header: () => <p className="text-end">Phone</p>,
    cell: ({ row }) => <p className="text-end">{row.getValue('phone_number')}</p>
  }),
  columnHelper.display({
    id: 'actions',
    header: () => <p className="text-center">Actions</p>,
    cell: ({ row, table }) => <div className="text-center">
      <DropdownMenu trigger={
        <Button variant="ghost">
          <BiDotsHorizontal />
        </Button>
      }>
        <DropdownMenuItem>
          <Link className="w-full" href={`/admin/companies/${row.original.id}`}>View</Link>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => table.options?.meta.onEdit(row.original.id)}>Edit</DropdownMenuItem>
        <DropdownMenuItem onClick={() => table.options?.meta.onDelete(row.original.id)}>Delete</DropdownMenuItem>
        <DropdownMenuItem>
          <Link className="w-full" href={`/admin/companies/${row.original.id}/add-packages`}>Add Packages</Link>
        </DropdownMenuItem>
      </DropdownMenu>
    </div>
  })
])