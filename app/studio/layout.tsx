import type { Metadata } from "next";

// The main address is the only indexable copy of the portfolio.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
