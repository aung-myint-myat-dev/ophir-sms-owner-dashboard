import { BiPencil, BiTrash } from "react-icons/bi";

export default function PackageCartItem({ cartPackage, index, onDelete, onEdit }) {
  return (
    <div
      className="group relative border-b border-dashed py-2.5 last:border-b-0"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase text-primary">
          <span className="text-sm text-muted-foreground">
            #{index + 1} {' '}
          </span>
          {cartPackage.moduleName}
        </h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDelete}
            className="flex size-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <BiTrash size={13} />
          </button>

          <button
            type="button"
            onClick={onEdit}
            className="flex size-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-primary/10 hover:text-destructive"
          >
            <BiPencil size={13} />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1 flex  justify-between items-end">
          <div>
            <h4 className="truncate text-base font-semibold">
              {cartPackage.packageName}
            </h4>

            <p className="text-xs text-muted-foreground">
              {cartPackage.planName}
            </p>
          </div>
          <span className="text-sm font-bold tabular-nums">
            {Number(cartPackage.price).toLocaleString()} MMK
          </span>
        </div>

      </div>
    </div>
  )
}