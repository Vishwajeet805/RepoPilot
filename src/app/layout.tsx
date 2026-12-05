import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RepoPilot — Autonomous AI Developer",
  description: "An autonomous AI developer agent that investigates GitHub issues, implements code changes, runs tests, and prepares pull requests.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
