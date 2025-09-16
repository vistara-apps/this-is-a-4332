import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Search } from 'lucide-react';
import Button from './ui/Button';
import Input from './ui/Input';

const Header = () => {
  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            variant="withIcon"
            placeholder="Search projects, transactions..."
            className="w-80"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm">
          <Bell className="w-4 h-4" />
        </Button>
        <ConnectButton />
      </div>
    </header>
  );
};

export default Header;