import { BiGitBranch, BiTrash } from "react-icons/bi"
import { Table, TableActionButton, TableActionButtonGroup, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHeader } from "../../../Components/Ui/Table"
import { TableSkeleton } from "../../../Components/Ui/TableSkeleton"
import { formatCurrency } from "../../../lib/utils"
import { getCompanyName } from "../../../Database/subscriptions"
import ModulePackagePlanNameCell from "./ModulePackagePlanNameCell"
import { TbArrowsUpDown } from "react-icons/tb"
import { LuEye } from "react-icons/lu"

export default function SubscriptionTable({
  subscriptions,
  loading,
  onEdit,
  onDelete,
  onViewLogs,
}) {
  return loading ? <TableSkeleton columns={8} /> : (

    <Table>
      <TableHeader>
        <TableRowHeader>
          <TableHead className="w-[80px] text-center">No.</TableHead>
          <TableHead>Company Name</TableHead>
          <TableHead className="ps-6">Item</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead>Subscribet At</TableHead>
          <TableHead className="text-center">Status</TableHead>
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
                {getCompanyName(subscription.company_id)}
              </TableCell>


              <TableCell className="font-medium">
                <ModulePackagePlanNameCell modulePackagePlanID={subscription.module_package_plan_id} />
              </TableCell>

              <TableCell className="font-medium text-right">
                {formatCurrency(subscription.price)}
              </TableCell>

              <TableCell className="font-medium">
                {subscription.subscribed_at}
              </TableCell>

              <TableCell className="font-medium capitalize text-sm text-center">
                {subscription.status}
              </TableCell>

              <TableCell className="text-right">
                <TableActionButtonGroup>
                  <TableActionButton
                    icon={TbArrowsUpDown}
                    onClick={() => onEdit(subscription)}
                    className="hover:bg-orange-500/10 hover:text-orange-500"
                  />
                  <TableActionButton
                    icon={LuEye}
                    onClick={() => onViewLogs(subscription)}
                    className="hover:bg-orange-500/10 hover:text-orange-500"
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