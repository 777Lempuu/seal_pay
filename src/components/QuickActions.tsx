import { Send, Receipt, Smartphone, Zap, Building2, Car, FileText, MoreHorizontal } from 'lucide-react';

const actions = [
  { icon: Send, label: 'Transfer', color: 'bg-blue-500' },
  { icon: Receipt, label: 'Pay Bill', color: 'bg-green-500' },
  { icon: Smartphone, label: 'Top Up', color: 'bg-orange-500' },
  { icon: Building2, label: 'Tax', color: 'bg-purple-500' },
  { icon: Car, label: 'Transport', color: 'bg-red-500' },
  { icon: Zap, label: 'Utilities', color: 'bg-yellow-500' },
  { icon: FileText, label: 'Permits', color: 'bg-teal-500' },
  { icon: MoreHorizontal, label: 'More', color: 'bg-gray-500' },
];

export const QuickActions = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div className={`${action.color} w-12 h-12 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-gray-700 font-medium text-center">{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
