import { BiCheck } from "react-icons/bi";

export default function RadioCard({
  name,
  value,
  label,
  description = null,
  selected = false,
  icon: Icon,
  onChange,
}) {
  return (
    <label
      className={`
        flex cursor-pointer items-center gap-3 rounded-xl border p-4
        transition-colors hover:bg-muted/50
        ${selected
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-border"
        }
      `}
    >
      <input
        type="radio"
        name={name}
        value={value}
        className="sr-only"
        checked={selected}
        onChange={() => onChange(value)}
      />

      {Icon && (
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
          <Icon className="size-4 text-muted-foreground" />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium">{label}</p>

        {description && (
          <p className="mt-1 text-xs text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      <span
        className={`
          flex size-5 shrink-0 items-center justify-center rounded-full border
          ${selected
            ? "border-primary bg-primary text-primary-foreground"
            : "border-muted-foreground/40"
          }
        `}
      >
        {selected && <BiCheck className="size-3" />}
      </span>
    </label>
  );
}
