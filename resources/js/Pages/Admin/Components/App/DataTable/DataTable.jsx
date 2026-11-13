import { useTable } from "@tanstack/react-table";
import { features } from "./DataTableFeatures";
import Input from "../../Ui/Input";
import { useState } from "react";

export default function DataTable({ columns, data, children, searchKey = '', filterPlaeholder = 'Filter', handleDelete, handleEdit }) {
  const [columnFilters, setColumnFilters] = useState([])

  const table = useTable({
    key: 'companies-data-table',
    debugTable: true,
    features,
    columns,
    data,
    meta: {
      onDelete: handleDelete,
      onEdit: handleEdit,
    },
    state: {
      columnFilters,
    },
    onColumnFiltersChange: setColumnFilters,
  })

  return (
    <>
      <div className="mb-4 flex items-center gap-2 justify-between">
        <div className="max-w-sm flex-1">
          <Input
            placeholder={filterPlaeholder}
            value={table.getColumn(searchKey)?.getFilterValue() ?? ""}
            onChange={(e) => table.getColumn(searchKey)?.setFilterValue(e.target.value)}
            className="max-w-sm" />
        </div>

        <div className="flex items-center gap-2">
          {children}
        </div>
      </div>
      <div className="w-full overflow-x-auto rounded-lg border border-border bg-card shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-muted/40">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-border">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="h-[36px] px-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                  >
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getFilteredRowModel().rows?.length ? (

              table.getFilteredRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border/70 transition-colors hover:bg-muted/30 last:border-0"
                >
                  {row.getAllCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="h-[36px] px-4 text-[13px] text-card-foreground"
                    >
                      <table.FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>

                <th
                  colSpan={columns.length}
                  className="h-11 px-4 text-xs font-semibold text-muted-foreground text-center"
                >
                  No result.
                </th>

              </tr>
            )}
          </tbody>

          {/* <tfoot className="border-t border-border bg-muted/20">
            {table.getFooterGroups().map((footerGroup) => (
              <tr key={footerGroup.id}>
                {footerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="h-11 px-4 text-xs font-semibold text-foreground"
                  >
                    {header.isPlaceholder ? null : (
                      <table.FlexRender footer={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </tfoot> */}
        </table>
      </div>
    </>

  )
}