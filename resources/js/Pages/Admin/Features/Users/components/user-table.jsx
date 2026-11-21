import { BiPencil, BiTrash } from "react-icons/bi"
import { Table, TableActionButton, TableActionButtonGroup, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHeader } from "../../../Components/Ui/Table"
import { TableSkeleton } from "../../../Components/Ui/TableSkeleton"

export default function UserTable({
  users,
  loading,
  onEdit,
  onDelete,
}) {
  return loading ? <TableSkeleton columns={7} /> : (

    <Table>
      <TableHeader>
        <TableRowHeader>
          <TableHead className="w-[80px] text-center">No.</TableHead>
          <TableHead>Company Name</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>User Name</TableHead>
          <TableHead>Phone Number</TableHead>
          <TableHead>Email</TableHead>
          <TableHead className="text-center"> Actions </TableHead>
        </TableRowHeader>
      </TableHeader>

      <TableBody>
        {users.length > 0 ? (
          users.map((user, index) => (
            <TableRow key={user.id}>
              <TableCell className="text-muted-foreground text-center">
                {index + 1}
              </TableCell>

              <TableCell className="font-medium">
                {user.company_name}
              </TableCell>

              <TableCell className="font-medium">
                {user.name}
              </TableCell>

              <TableCell className="font-medium text-muted-foreground">
                @{user.username}
              </TableCell>

              <TableCell className="font-medium">
                {user.phone ?? '0988998987'}
              </TableCell>

              <TableCell className="font-medium">
                {user.email}
              </TableCell>

              <TableCell>
                <TableActionButtonGroup>
                  <TableActionButton
                    icon={BiPencil}
                    onClick={() => onEdit(user)}
                    className="hover:bg-primary/10 hover:text-primary"
                  />

                  <TableActionButton
                    icon={BiTrash}
                    onClick={() => onDelete(user)}
                    className="hover:bg-red-500/10 hover:text-red-500"
                  />
                </TableActionButtonGroup>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={4}
              className="h-20 text-center font-semibold text-muted-foreground"
            >
              No user found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}