import Navbar from "../Components/App/Navbar";
import Sidebar from "../Components/App/Sidebar";
import { ThemeProvider } from "../Providers/ThemeProvider";

export default function AdminLayout({ children }) {
  return (
    <ThemeProvider>
      <div className="flex h-screen flex-col overflow-hidden p-2">

        <div className="flex min-h-0 flex-1 gap-2">
          <div className="w-44 shrink-0 overflow-hidden rounded-lg">
            <Sidebar />
          </div>

          <main className="relative min-h-0 min-w-0 flex-1 overflow-y-auto shadow-sm border rounded-xl p-2 hide-scrollbar bg-card">
            <Navbar />
            {children}
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}