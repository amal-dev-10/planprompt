import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  // latin-ext carries the rupee sign
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "PlanPrompt — Behavioural finance for Indian financial professionals",
    template: "%s · PlanPrompt",
  },
  description:
    "Understand the person behind the risk score. PlanPrompt gives Indian financial professionals a structured behavioural view of each client's risk, values, priorities and decision style.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
