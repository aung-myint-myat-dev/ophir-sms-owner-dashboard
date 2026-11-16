import { BiBell, BiChevronRight, BiMoon, BiSun } from "react-icons/bi";
import { useTheme } from "../../Hooks/use-theme";
import AppBreadcrumb from "./AppBreadcrumb";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="h-12 w-full rounded-xl p-4  flex items-center justify-between">
      <AppBreadcrumb />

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