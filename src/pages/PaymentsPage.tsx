import { Send, ArrowDownLeft, Search, Filter } from 'lucide-react';
import { useState } from 'react';

export const PaymentsPage = () => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');

  const handleSendMoney = () => {
    if (amount && recipient) {
      alert(`Sending $${amount} to ${recipient}`);
      setAmount('');
      setRecipient('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Payments</h2>
        <p className="text-sm text-gray-500">Send money and manage transfers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
          <Send className="w-8 h-8 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Send Money</h3>
          <p className="text-sm text-blue-100 mb-4">Transfer to another citizen or business</p>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Recipient ID or Email"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 backdrop-blur-sm placeholder-blue-200 text-white border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 backdrop-blur-sm placeholder-blue-200 text-white border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              onClick={handleSendMoney}
              className="w-full bg-white text-blue-700 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Send Payment
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white">
          <ArrowDownLeft className="w-8 h-8 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Request Money</h3>
          <p className="text-sm text-green-100 mb-4">Create a payment request</p>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="From (ID or Email)"
              className="w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 backdrop-blur-sm placeholder-green-200 text-white border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <input
              type="number"
              placeholder="Amount"
              className="w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 backdrop-blur-sm placeholder-green-200 text-white border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="w-full bg-white text-green-700 py-2 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              Create Request
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Payments</h3>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { name: 'John Smith', id: 'SL-2024-123456', amount: 125.00, date: 'Dec 19, 2024', type: 'sent' },
            { name: 'Sarah Johnson', id: 'SL-2024-654321', amount: 75.50, date: 'Dec 18, 2024', type: 'received' },
            { name: 'Mike Wilson', id: 'SL-2024-789012', amount: 200.00, date: 'Dec 17, 2024', type: 'sent' },
            { name: 'Emma Davis', id: 'SL-2024-345678', amount: 50.00, date: 'Dec 16, 2024', type: 'received' },
          ].map((payment, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  payment.type === 'sent' ? 'bg-red-100' : 'bg-green-100'
                }`}>
                  <span className={`text-lg font-bold ${
                    payment.type === 'sent' ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {payment.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{payment.name}</p>
                  <p className="text-xs text-gray-500">{payment.id}</p>
                  <p className="text-xs text-gray-400">{payment.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${
                  payment.type === 'sent' ? 'text-red-600' : 'text-green-600'
                }`}>
                  {payment.type === 'sent' ? '-' : '+'}${payment.amount.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 capitalize">{payment.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
