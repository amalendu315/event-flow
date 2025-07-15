import { AppHeader } from "./AppHeader";
import { Footer } from "./Footer";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      {children}
      <Footer />
    </div>
  );
}
