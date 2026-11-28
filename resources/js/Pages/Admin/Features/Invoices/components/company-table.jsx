import { BiPackage, BiPencil, BiTrash } from "react-icons/bi"
import { Table, TableActionButton, TableActionButtonGroup, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHeader } from "../../../Components/Ui/Table"
import { TableSkeleton } from "../../../Components/Ui/TableSkeleton"
import { LuEye, LuPackagePlus } from "react-icons/lu"

export default function CompanyTable({
  companies,
  loading,
  onView,
  onEdit,
  onDelete,
  onAddPackages,
}) {
  return loading ? <TableSkeleton columns={6} /> : (

    <Table>
      <TableHeader>
        <TableRowHeader>
          <TableHead className="w-[80px] text-center">No</TableHead>
          <TableHead>Company Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Address</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead className="text-center"> Actions </TableHead>
        </TableRowHeader>
      </TableHeader>

      <TableBody>
        {companies.length > 0 ? (
          companies.map((company, index) => (
            <TableRow key={company.id}>
              <TableCell className="text-muted-foreground text-center">
                #{index + 1}
              </TableCell>

              <TableCell className="font-medium">
                {company.name}
              </TableCell>

              <TableCell className="font-medium">
                {company.email}
              </TableCell>

              <TableCell className="font-medium text-muted-foreground">
                {company.address}
              </TableCell>

              <TableCell className="font-medium">
                {company.phone ?? '0988998987'}
              </TableCell>

              <TableCell>
                <TableActionButtonGroup>
                  <TableActionButton
                    icon={LuEye}
                    onClick={() => onView(company.id)}
                    className="hover:bg-primary/10 hover:text-primary"
                  />

                  <TableActionButton
                    icon={BiPencil}
                    onClick={() => onEdit(company)}
                    className="hover:bg-primary/10 hover:text-primary"
                  />

                  <TableActionButton
                    icon={LuPackagePlus}
                    onClick={() => onAddPackages(company.id)}
                    className="hover:bg-primary/10 hover:text-primary"
                  />

                  <TableActionButton
                    icon={BiTrash}
                    onClick={() => onDelete(company)}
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
              No company found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}