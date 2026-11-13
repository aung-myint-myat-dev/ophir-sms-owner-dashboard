import { Link, usePage } from "@inertiajs/react"

export default function NavGroup({ group }) {
  const { url } = usePage();
  return (
    <div className="pb-1.5">
      <h2 className="py-2 px-4 text-[10px] text-muted-foreground font-semibold">{group.title}</h2>
      <ul className="space-y-1">
        {group.children.map((item, index) => {
          const isActive = url.startsWith(item.href)
          return (
            <Link key={index} href={item.href} 
            className={`flex items-center rounded-md  gap-2 px-4 py-1.5 w-full text-xs text-primary font-semibold  transition-colors ${isActive ? 'bg-primary/10' : 'hover:bg-primary/10'}`}>
              {item.icon && <item.icon />}
              {item.name}</Link>
          )
        })}
      </ul>
    </div>
  )
}