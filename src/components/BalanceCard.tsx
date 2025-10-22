import { Eye, EyeOff, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { TribalPattern } from './TribalPattern';

export const BalanceCard = () => {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="relative bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 rounded-2xl p-6 text-white shadow-xl overflow-hidden">
      <div className="absolute inset-0">
        <TribalPattern className="absolute top-0 right-0 w-48 h-48 text-white opacity-10" />
        <TribalPattern className="absolute bottom-0 left-0 w-32 h-32 text-white opacity-10" />
      </div>

      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-teal-200 text-sm mb-1">Available Balance</p>
            <div className="flex items-center gap-3">
              <h2 className="text-4xl font-bold">
                {showBalance ? '$2,847.50' : '••••••'}
              </h2>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="p-2 hover:bg-teal-700 rounded-lg transition-colors"
              >
                {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <TrendingUp className="w-8 h-8" />
          </div>
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-teal-600">
          <div>
            <p className="text-xs text-teal-200 mb-1">This Month</p>
            <p className="text-lg font-semibold">$524.00</p>
          </div>
          <div className="h-8 w-px bg-teal-600"></div>
          <div>
            <p className="text-xs text-teal-200 mb-1">Savings</p>
            <p className="text-lg font-semibold">$1,200.00</p>
          </div>
        </div>
      </div>
    </div>
  );
};
