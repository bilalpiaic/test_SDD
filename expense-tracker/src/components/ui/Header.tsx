'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wallet } from 'lucide-react';

export function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
            <Wallet className="h-6 w-6" />
            <span>Expense Tracker</span>
          </Link>

          {/* Navigation */}
          <nav className="flex gap-1">
            <Link
              href="/"
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                isActive('/')
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/add"
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                isActive('/add')
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              Add Expense
            </Link>
            <Link
              href="/expenses"
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                isActive('/expenses')
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              All Expenses
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
