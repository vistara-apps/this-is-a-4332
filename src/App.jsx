import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TokenCreator from './components/TokenCreator';
import NFTGenerator from './components/NFTGenerator';
import BulkSender from './components/BulkSender';
import Whitelister from './components/Whitelister';
import PresaleLauncher from './components/PresaleLauncher';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'tokens':
        return <TokenCreator />;
      case 'nfts':
        return <NFTGenerator />;
      case 'distribute':
        return <BulkSender />;
      case 'whitelist':
        return <Whitelister />;
      case 'presale':
        return <PresaleLauncher />;
      case 'settings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Settings</h1>
            <p className="text-muted-foreground">Settings panel coming soon...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background gradient-bg">
      <div className="flex">
        <Sidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;