import { Link } from "@inertiajs/react";

const DOT_COLORS = {
  green: "bg-emerald-500",
  red: "bg-rose-500",
  orange: "bg-amber-500",
  gray: "bg-muted-foreground/50",
};

const formatValue = (stat) => {
  const value = new Intl.NumberFormat("en-US").format(Number(stat.value) || 0);
  return stat.suffix ? `${value} ${stat.suffix}` : value;
};

export default function Stat({ stat }) {
  return (
    <Link
      href={stat.href}
      className="flex min-h-28 w-full flex-col justify-between rounded-xl border border-border bg-card p-3.5 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-4"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium tracking-wide text-muted-foreground">
          {stat.label}
        </p>

        {stat.icon && <stat.icon className="text-muted-foreground size-4"/>}
      </div>

      <div className="flex items-end justify-between gap-2">
        <p
          className={`min-w-0 text-3xl font-semibold leading-tight tracking-tight text-foreground ${stat.currency ? "break-all" : ""
            }`}
        >
          {formatValue(stat)}
        </p>

        {stat.subValues?.length > 0 && (
          <dl className="grid shrink-0 grid-cols-2 gap-x-2 gap-y-1 pb-0.5">
            {stat.subValues.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-1 whitespace-nowrap text-[10px] text-muted-foreground"
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 shrink-0 rounded-full ${DOT_COLORS[item.color] ?? DOT_COLORS.gray
                    }`}
                />
                <dt>{item.value} {item.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Link>
  );
}