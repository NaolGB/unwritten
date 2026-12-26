import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";

// The header, content area and footer shared by every page except the home page.
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="content" className="px-4 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-28 lg:px-12">
        {children}
      </main>
      <Footer />
    </>
  );
}
