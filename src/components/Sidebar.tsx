import { Home, CreditCard, Settings, X, Receipt, User } from 'lucide-react';
import { TribalPattern } from './TribalPattern';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: string;
  onNavigate: (view: string) => void;
}

const menuItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'profile', icon: User, label: 'Profile' },
  { id: 'payments', icon: CreditCard, label: 'Payments' },
  { id: 'bills', icon: Receipt, label: 'Bills' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export const Sidebar = ({ isOpen, onClose, currentView, onNavigate }: SidebarProps) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-teal-700 via-teal-600 to-teal-700
        text-white z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static
      `}>
        <div className="absolute inset-0 overflow-hidden">
          <TribalPattern className="absolute top-10 right-0 w-64 h-64 text-white opacity-5" />
          <TribalPattern className="absolute bottom-10 left-0 w-64 h-64 text-white opacity-5" />
        </div>

        <div className="relative h-full flex flex-col">
          <div className="p-6 border-b border-teal-600">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <div className="text-teal-700 font-bold text-xl">S</div>
                </div>
                <div>
                  <h2 className="text-xl font-bold">SealPay</h2>
                  <p className="text-xs text-teal-200">Seal Government</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="lg:hidden p-2 hover:bg-teal-600 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto py-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={`
                    w-full flex items-center gap-3 px-6 py-3 transition-all
                    ${isActive
                      ? 'bg-white text-teal-700 font-semibold shadow-md'
                      : 'text-teal-50 hover:bg-teal-600'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-6 border-t border-teal-600">
            <div className="bg-teal-800 bg-opacity-50 rounded-lg p-4">
              <p className="text-xs text-teal-200 mb-1">Citizen ID</p>
              <p className="text-sm font-semibold">SL-2024-789456</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
