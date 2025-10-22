import { Zap, Droplet, Wifi, AlertCircle } from 'lucide-react';

const bills = [
  {
    id: 1,
    icon: Zap,
    title: 'Electricity Bill',
    provider: 'Seal Power Authority',
    amount: 127.50,
    dueDate: 'Due in 3 days',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    urgent: true
  },
  {
    id: 2,
    icon: Droplet,
    title: 'Water Bill',
    provider: 'Seal Water Services',
    amount: 45.00,
    dueDate: 'Due in 7 days',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    urgent: false
  },
  {
    id: 3,
    icon: Wifi,
    title: 'Internet Service',
    provider: 'Seal Telecom',
    amount: 89.99,
    dueDate: 'Due in 12 days',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    urgent: false
  },
];

export const UpcomingBills = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Upcoming Bills</h3>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
          3 bills
        </span>
      </div>

      <div className="space-y-3">
        {bills.map((bill) => {
          const Icon = bill.icon;
          return (
            <div
              key={bill.id}
              className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className={`${bill.bg} w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon className={`w-5 h-5 ${bill.color}`} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">
                    {bill.title}
                  </h4>
                  {bill.urgent && (
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                  )}
                </div>
                <p className="text-xs text-gray-500 truncate">{bill.provider}</p>
                <p className={`text-xs mt-1 ${bill.urgent ? 'text-orange-600 font-medium' : 'text-gray-400'}`}>
                  {bill.dueDate}
                </p>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">
                  ${bill.amount.toFixed(2)}
                </p>
                <button className="text-xs text-teal-600 font-medium hover:text-teal-700 mt-1">
                  Pay Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button className="w-full mt-4 py-3 text-sm text-teal-600 font-medium hover:bg-teal-50 rounded-lg transition-colors">
        Set Up Auto-Pay
      </button>
    </div>
  );
};
