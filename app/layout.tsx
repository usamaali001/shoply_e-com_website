import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import { CartDrawer } from "@/components/cart-drawer";
import PageTransition from "@/components/page-transition";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Auraluxe",
  description: "Premium everyday essentials for movement and style.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const d = document.documentElement;
                d.classList.add('no-transition');
                setTimeout(() => d.classList.remove('no-transition'), 50);
              })();
            `,
          }}
        />
        <Providers>
          <Navbar />
          <CartDrawer />
          <main className="min-h-screen">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
