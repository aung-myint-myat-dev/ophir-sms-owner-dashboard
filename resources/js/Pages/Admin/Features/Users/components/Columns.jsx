import { createColumnHelper } from "@tanstack/react-table"
import { BiDotsHorizontal } from "react-icons/bi"
import DropdownMenu, { DropdownMenuItem } from "../../../Components/Ui/DropdownMenu"
import Button from "../../../Components/Ui/Button"

const columnHelper = createColumnHelper()

export const columns = columnHelper.columns([
  columnHelper.display({
    id: 'id',
    header: () => <p className="text-center max-w-max">Id</p>,
    cell: ({ row }) => <p className="text-center max-w-max">#{row.index + 1}</p>
  }),
  columnHelper.accessor('name', {
    header: "Name",
  }),
  columnHelper.accessor('username', {
    header: "Username",
  }),
  columnHelper.accessor('email', {
    header: "Email",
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
        <DropdownMenuItem onClick={() => table.options?.meta.onEdit(row.original.id)}> Edit </DropdownMenuItem>
        <DropdownMenuItem onClick={() => table.options?.meta.onDelete(row.original.id)}>Delete</DropdownMenuItem>
      </DropdownMenu>
    </div>
  })
])