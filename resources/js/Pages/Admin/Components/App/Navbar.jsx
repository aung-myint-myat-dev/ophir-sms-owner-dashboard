import { Link } from "@inertiajs/react";
import { BiBell, BiChevronRight, BiMoon, BiSun } from "react-icons/bi";
import { useTheme } from "../../Hooks/use-theme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="h-12 sticky top-0 left-0 w-full bg-card p-2 flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <Link href="/admin" className="text-xs font-bold text-muted-foreground">Dashboard</Link>
        <BiChevronRight className="text-muted-foreground"/>
        <Link href="/admin" className="text-xs font-bold text-muted-foreground">Categories</Link>

      </div>

      <div className="flex items-center gap-4">
        <BiBell />
        <button onClick={toggleTheme} className="active:animate-spin">
          {theme === "light" ? (
            <BiMoon />
          ) : (
            <BiSun />
          )}
        </button>
      </div>
    </nav>
  )
}