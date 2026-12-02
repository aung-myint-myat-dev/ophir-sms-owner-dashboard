import { LuEye } from "react-icons/lu";
import { BiPrinter } from "react-icons/bi";
import { Table, TableActionButton, TableActionButtonGroup, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHeader } from "../../../Components/Ui/Table";
import { TableSkeleton } from "../../../Components/Ui/TableSkeleton";
import { formatCurrency, formatDate } from "../../../lib/utils";
import PaymentStatusBadge from "./payment-status-badge";
import "../style.css"

export default function DataTable({ payments, loading, onView, onPrint }) {
  if (loading) return <TableSkeleton columns={9} />;

  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[1200px] payment-table">
        <TableHeader>
          <TableRowHeader>
            <TableHead fixed className="whitespace-nowrap">
              Payment Number
            </TableHead>

            <TableHead fixed className="whitespace-nowrap">
              Invoice
            </TableHead>

            <TableHead className="whitespace-nowrap">School</TableHead>
            <TableHead className="whitespace-nowrap">Payment Date</TableHead>
            <TableHead className="whitespace-nowrap">Method</TableHead>
            <TableHead className="whitespace-nowrap">Type</TableHead>
            <TableHead className="whitespace-nowrap text-right">Amount</TableHead>
            <TableHead className="whitespace-nowrap text-center">Status</TableHead>

            <TableHead fixed className="whitespace-nowrap text-center">
              Actions
            </TableHead>
          </TableRowHeader>
        </TableHeader>

        <TableBody>
          {payments.length ? payments.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell className="whitespace-nowrap font-medium">
                {payment.payment_number}
              </TableCell>

              <TableCell className="whitespace-nowrap">
                {payment.invoice?.invoice_number ?? "—"}
              </TableCell>

              <TableCell className="whitespace-nowrap">{payment.schoolName}</TableCell>
              <TableCell className="whitespace-nowrap">{formatDate(payment.payment_date)}</TableCell>
              <TableCell className="whitespace-nowrap capitalize">
                {payment.payment_method.replaceAll("_", " ")}
              </TableCell>
              <TableCell className="whitespace-nowrap capitalize">
                {payment.payment_type.replaceAll("_", " ")}
              </TableCell>

              <TableCell className="whitespace-nowrap text-right">
                {formatCurrency(payment.amount)} MMK
              </TableCell>

              <TableCell className="whitespace-nowrap text-center">
                <PaymentStatusBadge status={payment.status} />
              </TableCell>

              <TableCell fixed>
                <TableActionButtonGroup>
                  <TableActionButton
                    icon={LuEye}
                    aria-label={`View payment ${payment.payment_number}`}
                    onClick={() => onView(payment.id)}
                  />
                  <TableActionButton
                    icon={BiPrinter}
                    aria-label={`Print receipt ${payment.payment_number}`}
                    onClick={() => onPrint(payment.id)}
                  />
                </TableActionButtonGroup>
              </TableCell>
            </TableRow>
          )) : (
            <TableRow>
              <TableCell colSpan={9} className="h-20 text-center font-semibold text-muted-foreground">
                No payments found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
