import { ArrowUpRight, ArrowDownLeft, Building2, Zap, Smartphone } from 'lucide-react';

const transactions = [
  {
    id: 1,
    type: 'outgoing',
    title: 'Property Tax Payment',
    subtitle: 'Seal Property Division',
    amount: -245.00,
    icon: Building2,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    date: 'Today, 2:30 PM'
  },
  {
    id: 2,
    type: 'outgoing',
    title: 'Utility Bill',
    subtitle: 'Seal Power & Water',
    amount: -89.50,
    icon: Zap,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    date: 'Yesterday, 10:15 AM'
  },
  {
    id: 3,
    type: 'incoming',
    title: 'Tax Refund',
    subtitle: 'Seal Revenue Service',
    amount: 150.00,
    icon: ArrowDownLeft,
    color: 'text-green-600',
    bg: 'bg-green-50',
    date: 'Dec 18, 3:45 PM'
  },
  {
    id: 4,
    type: 'outgoing',
    title: 'Mobile Top-up',
    subtitle: 'Seal Telecom',
    amount: -25.00,
    icon: Smartphone,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    date: 'Dec 17, 9:20 AM'
  },
];

export const RecentTransactions = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
        <button className="text-sm text-teal-600 font-medium hover:text-teal-700">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {transactions.map((transaction) => {
          const Icon = transaction.icon;
          return (
            <div
              key={transaction.id}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className={`${transaction.bg} w-12 h-12 rounded-xl flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${transaction.color}`} />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-900 truncate">
                  {transaction.title}
                </h4>
                <p className="text-xs text-gray-500 truncate">{transaction.subtitle}</p>
                <p className="text-xs text-gray-400 mt-0.5">{transaction.date}</p>
              </div>

              <div className="flex items-center gap-1">
                <span className={`text-lg font-bold ${
                  transaction.amount > 0 ? 'text-green-600' : 'text-gray-900'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </span>
                {transaction.type === 'outgoing' ? (
                  <ArrowUpRight className="w-4 h-4 text-gray-400" />
                ) : (
                  <ArrowDownLeft className="w-4 h-4 text-green-500" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
