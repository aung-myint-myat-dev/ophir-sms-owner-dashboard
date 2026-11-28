import { BiPencil, BiTrash } from "react-icons/bi"
import { Table, TableActionButton, TableActionButtonGroup, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHeader } from "../../../Components/Ui/Table"
import { TableSkeleton } from "../../../Components/Ui/TableSkeleton"
import { LuEye, LuPackagePlus } from "react-icons/lu"

export default function ModuleTable({
  modules,
  loading,
  onView,
  onAddPackage,
  onEdit,
  onDelete,
}) {
  return loading ? <TableSkeleton columns={3} /> : (

    <Table>
      <TableHeader>
        <TableRowHeader>
          <TableHead className="w-[80px] text-center">No.</TableHead>
          <TableHead>Module Name</TableHead>
          <TableHead className="text-center">
            Actions
          </TableHead>
        </TableRowHeader>
      </TableHeader>

      <TableBody>
        {modules.length > 0 ? (
          modules.map((module, index) => (
            <TableRow key={index}>
              <TableCell className="text-muted-foreground text-center">
                {index + 1}
              </TableCell>

              <TableCell className="font-medium">
                {module.name}
              </TableCell>

              <TableCell>
                <TableActionButtonGroup>
                  <TableActionButton
                    icon={LuEye}
                    onClick={() => onView(module.id)}
                    className="hover:bg-yellow-500/10 hover:text-yellow-500"
                  />

                  <TableActionButton
                    icon={LuPackagePlus}
                    onClick={() => onAddPackage(module.id)}
                    className="hover:bg-green-500/10 hover:text-green-500"
                  />

                  <TableActionButton
                    icon={BiPencil}
                    onClick={() => onEdit(module.id)}
                    className="hover:bg-primary/10 hover:text-primary"
                  />

                  <TableActionButton
                    icon={BiTrash}
                    onClick={() => onDelete(module)}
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
              No Module Yet.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}