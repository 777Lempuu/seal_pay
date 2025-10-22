import { Zap, Droplet, Wifi, Phone, AlertCircle, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export const BillsPage = () => {
  const [bills, setBills] = useState([
    { id: 1, icon: Zap, title: 'Electricity', provider: 'Seal Power Authority', amount: 127.50, due: '3 days', paid: false, color: 'yellow' },
    { id: 2, icon: Droplet, title: 'Water', provider: 'Seal Water Services', amount: 45.00, due: '7 days', paid: false, color: 'blue' },
    { id: 3, icon: Wifi, title: 'Internet', provider: 'Seal Telecom', amount: 89.99, due: '12 days', paid: false, color: 'purple' },
    { id: 4, icon: Phone, title: 'Mobile', provider: 'Seal Telecom', amount: 45.00, due: '15 days', paid: false, color: 'green' },
  ]);

  const handlePayBill = (billId: number) => {
    setBills(bills.map(bill =>
      bill.id === billId ? { ...bill, paid: true } : bill
    ));
  };

  const totalUnpaid = bills.filter(b => !b.paid).reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Bills & Utilities</h2>
        <p className="text-sm text-gray-500">Manage and pay your bills</p>
      </div>

      <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-teal-200 text-sm mb-1">Total Unpaid Bills</p>
            <h3 className="text-4xl font-bold">${totalUnpaid.toFixed(2)}</h3>
            <p className="text-sm text-teal-100 mt-2">{bills.filter(b => !b.paid).length} bills pending</p>
          </div>
          <button className="bg-white text-teal-700 px-6 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors">
            Pay All
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Bills</h3>
        <div className="space-y-3">
          {bills.map((bill) => {
            const Icon = bill.icon;
            const colorClasses = {
              yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', button: 'bg-yellow-600 hover:bg-yellow-700' },
              blue: { bg: 'bg-blue-50', text: 'text-blue-600', button: 'bg-blue-600 hover:bg-blue-700' },
              purple: { bg: 'bg-purple-50', text: 'text-purple-600', button: 'bg-purple-600 hover:bg-purple-700' },
              green: { bg: 'bg-green-50', text: 'text-green-600', button: 'bg-green-600 hover:bg-green-700' },
            };
            const colors = colorClasses[bill.color as keyof typeof colorClasses];

            return (
              <div
                key={bill.id}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                  bill.paid ? 'border-green-200 bg-green-50' : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className={`${bill.paid ? 'bg-green-100' : colors.bg} w-14 h-14 rounded-xl flex items-center justify-center`}>
                  {bill.paid ? (
                    <CheckCircle className="w-7 h-7 text-green-600" />
                  ) : (
                    <Icon className={`w-7 h-7 ${colors.text}`} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-semibold text-gray-900">{bill.title}</h4>
                    {!bill.paid && parseInt(bill.due) <= 5 && (
                      <AlertCircle className="w-4 h-4 text-orange-500" />
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{bill.provider}</p>
                  <p className={`text-xs mt-1 ${
                    bill.paid ? 'text-green-600 font-medium' :
                    parseInt(bill.due) <= 5 ? 'text-orange-600 font-medium' : 'text-gray-400'
                  }`}>
                    {bill.paid ? 'Paid' : `Due in ${bill.due}`}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900 mb-2">
                    ${bill.amount.toFixed(2)}
                  </p>
                  {!bill.paid ? (
                    <button
                      onClick={() => handlePayBill(bill.id)}
                      className={`${colors.button} text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors`}
                    >
                      Pay Now
                    </button>
                  ) : (
                    <span className="text-sm text-green-600 font-medium">✓ Paid</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Auto-Pay Settings</h3>
        <p className="text-sm text-gray-600 mb-4">
          Set up automatic payments to never miss a due date
        </p>
        <button className="w-full py-3 border-2 border-dashed border-gray-200 hover:border-teal-500 rounded-lg text-teal-600 font-medium transition-colors">
          Enable Auto-Pay
        </button>
      </div>
    </div>
  );
};
