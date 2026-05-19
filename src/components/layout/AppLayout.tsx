import { LayoutGroup, motion } from "framer-motion";
import { Outlet } from "react-router-dom";
import { AIChatWidget } from "./AIChatWidget";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export function AppLayout() {
  const { sidebarCollapsed } = useAppStore();

  return (
    <LayoutGroup>
      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />

        <div
          className={cn(
            "flex min-h-[calc(100vh-3.5rem)] pt-14 transition-[padding] duration-300 md:pt-16",
            sidebarCollapsed ? "md:pl-[72px]" : "md:pl-64",
          )}
        >
          <div className="flex min-w-0 flex-1 flex-col">
            <main className="flex-1 p-4 md:p-6 lg:p-8">
              <motion.div
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <Outlet />
              </motion.div>
            </main>
            <Footer />
          </div>
          <AIChatWidget />
        </div>
      </div>
    </LayoutGroup>
  );
}
