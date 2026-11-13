import { Link } from "@inertiajs/react";

export default function Stat({ stat }) {
  return (
    <Link href={stat.href} className="inline-block w-full max-w-sm p-4 bg-card rounded-lg shadow-sm border active:shadow-none transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between text-muted-foreground">
        <p className="text-[12px] tracking-wide">{stat.label}</p>
        {stat.icon && <stat.icon className="size-[12px]"/>}
      </div>

      <h1 className="text-3xl font-semibold mt-6 text-primary">+ {stat.value}</h1>
    </Link>
  )
}