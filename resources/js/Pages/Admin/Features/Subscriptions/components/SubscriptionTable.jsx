import { BiPencil, BiTrash } from "react-icons/bi"
import { Table, TableActionButton, TableActionButtonGroup, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHeader } from "../../../Components/Ui/Table"
import { TableSkeleton } from "../../../Components/Ui/TableSkeleton"
import { formatCurrency } from "../../../lib/utils"

export default function SubscriptionTable({
  subscriptions,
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
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Discount</TableHead>
          <TableHead>Expire On</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-center">
            Actions
          </TableHead>
        </TableRowHeader>
      </TableHeader>

      <TableBody>
        {subscriptions.length > 0 ? (
          subscriptions.map((subscription, index) => (
            <TableRow key={subscription.id}>
              <TableCell className="text-muted-foreground text-center">
                # {index + 1}
              </TableCell>

              <TableCell className="font-medium">
                {subscription.company_package_plan_id}
              </TableCell>

              <TableCell className="font-medium text-right">
                {formatCurrency(subscription.price)}
              </TableCell>

              <TableCell className="font-medium text-right">
                {formatCurrency(subscription.discount)}
              </TableCell>


              <TableCell className="font-medium">
                {subscription.expire_on}
              </TableCell>


              <TableCell className="font-medium capitalize">
                {subscription.status}
              </TableCell>

              <TableCell className="text-right">
                <TableActionButtonGroup>
                  <TableActionButton
                    icon={BiPencil}
                    onClick={() => onEdit(subscription)}
                    className="hover:bg-primary/10 hover:text-primary"
                  />

                  <TableActionButton
                    icon={BiTrash}
                    onClick={() => onDelete(subscription)}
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