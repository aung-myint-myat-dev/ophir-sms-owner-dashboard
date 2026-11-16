import { BiTrash } from "react-icons/bi";

export default function PackageCartItem({ cartPackage, index, onDelete }) {
  return (
    <div
      className="group relative border-b border-dashed py-2.5 last:border-b-0"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="rounded text-xs font-bold uppercase text-primary">
              {cartPackage.moduleName}
            </span>

            <span className="text-xs text-muted-foreground">
              #{index + 1}
            </span>
          </div>

          <h4 className="truncate text-xs font-semibold">
            {cartPackage.packageName}
          </h4>

          <p className="text-[10px] text-muted-foreground">
            {cartPackage.planName}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="text-xs font-bold tabular-nums">
            {Number(cartPackage.price).toLocaleString()} MMK
          </span>

          <button
            type="button"
            onClick={onDelete}
            className="flex size-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <BiTrash size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}