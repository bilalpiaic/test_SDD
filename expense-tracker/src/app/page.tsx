import { DashboardClient } from '@/components/features/dashboard';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-600">
          Overview of your expenses for the current month
        </p>
      </div>
      <DashboardClient />
    </div>
  );
}

