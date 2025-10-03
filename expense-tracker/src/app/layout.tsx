import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ui/Header";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { BackgroundAnimation } from "@/components/ui/background-animation";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Expense Tracker | Manage Your Personal Expenses",
  description: "Track your personal expenses with ease. Add, view, and manage expenses by category with a simple and intuitive interface.",
  keywords: ["expense tracker", "personal finance", "budget", "expenses", "money management"],
  authors: [{ name: "Expense Tracker Team" }],
  creator: "Expense Tracker",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://expense-tracker.example.com",
    title: "Expense Tracker",
    description: "Track your personal expenses with ease",
    siteName: "Expense Tracker",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <ThemeProvider enablePersistence>
          <BackgroundAnimation intensity="low" className="fixed inset-0 -z-10" />
          <Header />
          <main className="min-h-[calc(100vh-4rem)] relative z-10">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
