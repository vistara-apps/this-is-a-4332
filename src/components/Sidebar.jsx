import React from 'react';
import { 
  Coins, 
  Image, 
  Send, 
  Users, 
  Rocket, 
  BarChart3, 
  Settings,
  Sparkles
} from 'lucide-react';

const Sidebar = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'tokens', label: 'Token Creator', icon: Coins },
    { id: 'nfts', label: 'NFT Generator', icon: Image },
    { id: 'distribute', label: 'Bulk Sender', icon: Send },
    { id: 'whitelist', label: 'Whitelister', icon: Users },
    { id: 'presale', label: 'Presale Launcher', icon: Rocket },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-orange-400 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">MemeMint</h1>
            <p className="text-xs text-muted-foreground">Studio</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Subscription Status */}
      <div className="p-4 border-t border-border">
        <div className="bg-muted rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Free Plan</span>
            <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
              0/1
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            1 project remaining
          </p>
          <button className="w-full bg-primary text-primary-foreground text-xs py-2 rounded-md hover:bg-primary/90 transition-colors">
            Upgrade Plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;