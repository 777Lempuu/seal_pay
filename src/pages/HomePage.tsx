import { BalanceCard } from '../components/BalanceCard';
import { QuickActions } from '../components/QuickActions';
import { RecentTransactions } from '../components/RecentTransactions';
import { ServiceCards } from '../components/ServiceCards';
import { UpcomingBills } from '../components/UpcomingBills';
import { TribalPattern } from '../components/TribalPattern';

export const HomePage = () => {
  return (
    <div className="relative">
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none">
        <TribalPattern className="w-full h-full text-teal-600 opacity-5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Welcome back, Citizen
          </h2>
          <p className="text-sm text-gray-500">
            Here's your financial overview
          </p>
        </div>

        <BalanceCard />

        <QuickActions />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentTransactions />
          <UpcomingBills />
        </div>

        <ServiceCards />

        <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48">
            <TribalPattern className="w-full h-full text-white opacity-10" />
          </div>
          <div className="relative">
            <h3 className="text-lg font-semibold mb-2">Exclusive Citizen Benefits</h3>
            <p className="text-sm text-teal-100 mb-4">
              Enjoy special discounts on government services and early access to new features.
            </p>
            <button className="bg-white text-teal-700 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-teal-50 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
