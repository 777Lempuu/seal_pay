import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { PaymentsPage } from './pages/PaymentsPage';
import { BillsPage } from './pages/BillsPage';
import { SettingsPage } from './pages/SettingsPage';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('home');

  const renderPage = () => {
    switch (currentView) {
      case 'home':
        return <HomePage />;
      case 'profile':
        return <ProfilePage />;
      case 'payments':
        return <PaymentsPage />;
      case 'bills':
        return <BillsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentView={currentView}
        onNavigate={setCurrentView}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          {renderPage()}

          <footer className="text-center py-6 text-xs text-gray-500">
            <p>Seal Government Smart Pay System</p>
            <p className="mt-1">Secure • Reliable • For the People</p>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
