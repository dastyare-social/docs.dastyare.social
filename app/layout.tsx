import { RootProvider } from "fumadocs-ui/provider/next";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import "./global.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import { source } from "@/lib/source";
import { baseOptions } from "@/lib/layout.shared";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dastyare Social — Docs",
    template: "%s | Dastyare Social — Docs",
  },
  description:
    "Step-by-step installation guides for Dastyare Social CS and SH — Docker, VPS and Vercel.",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>
          <DocsLayout
            tree={source.getPageTree()}
            tabMode="auto"
            {...baseOptions()}
          >
            {children}
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
