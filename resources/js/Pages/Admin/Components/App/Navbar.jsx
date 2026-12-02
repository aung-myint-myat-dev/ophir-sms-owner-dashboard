import { useTheme } from "../../Hooks/use-theme";
import AppBreadcrumb from "./AppBreadcrumb";

export default function Navbar() {
  return (
    <nav className="w-full rounded-xl p-4  flex items-center justify-between bg-primary">
      <AppBreadcrumb />

      <h2 className="font-semibold text-primary-foreground tracking-wider">
        Owner Dashboard
      </h2>
    </nav>
  )
}