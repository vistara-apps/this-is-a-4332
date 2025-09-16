import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/Tabs';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';
import { Users, Plus, Upload, Download, Search, Filter } from 'lucide-react';

const Whitelister = () => {
  const [whitelists, setWhitelists] = useState([
    {
      id: 1,
      name: 'Early Supporters',
      addresses: 150,
      created: '2024-01-15',
      status: 'active'
    },
    {
      id: 2,
      name: 'Community Contributors',
      addresses: 75,
      created: '2024-01-10',
      status: 'active'
    }
  ]);

  const [currentWhitelist, setCurrentWhitelist] = useState({
    name: '',
    description: '',
    addresses: ''
  });

  const [holderQuery, setHolderQuery] = useState({
    contractAddress: '',
    blockchain: '',
    minBalance: '',
    blockHeight: ''
  });

  const [searchTerm, setSearchTerm] = useState('');

  const blockchainOptions = [
    { value: 'ethereum', label: 'Ethereum' },
    { value: 'polygon', label: 'Polygon' },
    { value: 'arbitrum', label: 'Arbitrum' },
    { value: 'base', label: 'Base' },
  ];

  const handleCreateWhitelist = () => {
    const newWhitelist = {
      id: Date.now(),
      name: currentWhitelist.name,
      addresses: currentWhitelist.addresses.split('\n').filter(addr => addr.trim()).length,
      created: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    
    setWhitelists(prev => [...prev, newWhitelist]);
    setCurrentWhitelist({ name: '', description: '', addresses: '' });
  };

  const handleSnapshotHolders = async () => {
    // Implementation for taking holder snapshots
    console.log('Taking snapshot with params:', holderQuery);
  };

  const exportWhitelist = (whitelistId) => {
    // Implementation for exporting whitelist
    console.log('Exporting whitelist:', whitelistId);
  };

  const filteredWhitelists = whitelists.filter(whitelist =>
    whitelist.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Whitelister & Holder Management</h1>
        <p className="text-muted-foreground">
          Create and manage whitelists for presales, airdrops, and exclusive access. Take holder snapshots for governance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Whitelist Management
              </CardTitle>
              <CardDescription>
                Create new whitelists or take snapshots of token holders.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="create">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="create">Create Whitelist</TabsTrigger>
                  <TabsTrigger value="snapshot">Holder Snapshot</TabsTrigger>
                  <TabsTrigger value="manage">Manage Lists</TabsTrigger>
                </TabsList>

                <TabsContent value="create" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Whitelist Name</label>
                      <Input
                        placeholder="e.g., Early Bird Presale"
                        value={currentWhitelist.name}
                        onChange={(e) => setCurrentWhitelist(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Description</label>
                      <Input
                        variant="textarea"
                        placeholder="Describe the purpose of this whitelist..."
                        value={currentWhitelist.description}
                        onChange={(e) => setCurrentWhitelist(prev => ({ ...prev, description: e.target.value }))}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Wallet Addresses</label>
                      <Input
                        variant="textarea"
                        placeholder="0x123...&#10;0x456...&#10;0x789..."
                        value={currentWhitelist.addresses}
                        onChange={(e) => setCurrentWhitelist(prev => ({ ...prev, addresses: e.target.value }))}
                        className="min-h-[120px]"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        One address per line
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <Button 
                        onClick={handleCreateWhitelist}
                        disabled={!currentWhitelist.name || !currentWhitelist.addresses}
                        className="flex-1"
                      >
                        Create Whitelist
                      </Button>
                      <Button variant="outline">
                        <Upload className="w-4 h-4 mr-2" />
                        Import CSV
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="snapshot" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Token Contract Address</label>
                      <Input
                        placeholder="0x..."
                        value={holderQuery.contractAddress}
                        onChange={(e) => setHolderQuery(prev => ({ ...prev, contractAddress: e.target.value }))}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Blockchain</label>
                        <Select
                          options={blockchainOptions}
                          value={holderQuery.blockchain}
                          onChange={(value) => setHolderQuery(prev => ({ ...prev, blockchain: value }))}
                          placeholder="Select network"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Minimum Balance</label>
                        <Input
                          placeholder="e.g., 100"
                          value={holderQuery.minBalance}
                          onChange={(e) => setHolderQuery(prev => ({ ...prev, minBalance: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Block Height (optional)</label>
                      <Input
                        placeholder="e.g., 18500000 (leave empty for latest)"
                        value={holderQuery.blockHeight}
                        onChange={(e) => setHolderQuery(prev => ({ ...prev, blockHeight: e.target.value }))}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Specify a block height for historical snapshots
                      </p>
                    </div>

                    <Button 
                      onClick={handleSnapshotHolders}
                      disabled={!holderQuery.contractAddress || !holderQuery.blockchain}
                      className="w-full"
                    >
                      Take Snapshot
                    </Button>

                    <Card className="bg-muted/50">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">💡 Snapshot Tips</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Snapshots capture holder balances at a specific block</li>
                          <li>• Use minimum balance to filter out dust wallets</li>
                          <li>• Historical snapshots require archive node access</li>
                          <li>• Results can be exported as CSV or JSON</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="manage" className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          placeholder="Search whitelists..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-3">
                      {filteredWhitelists.map((whitelist) => (
                        <Card key={whitelist.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-medium">{whitelist.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {whitelist.addresses} addresses • Created {whitelist.created}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-1 rounded text-xs ${
                                  whitelist.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                                }`}>
                                  {whitelist.status}
                                </span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => exportWhitelist(whitelist.id)}
                                >
                                  <Download className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}

                      {filteredWhitelists.length === 0 && (
                        <div className="text-center py-8">
                          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                          <h3 className="text-lg font-medium mb-2">
                            {searchTerm ? 'No whitelists found' : 'No whitelists yet'}
                          </h3>
                          <p className="text-muted-foreground mb-4">
                            {searchTerm ? 'Try adjusting your search terms.' : 'Create your first whitelist to get started.'}
                          </p>
                          {!searchTerm && (
                            <Button>
                              <Plus className="w-4 h-4 mr-2" />
                              Create Whitelist
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Whitelists</span>
                <span className="font-semibold">{whitelists.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Addresses</span>
                <span className="font-semibold">
                  {whitelists.reduce((sum, list) => sum + list.addresses, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Lists</span>
                <span className="font-semibold">
                  {whitelists.filter(list => list.status === 'active').length}
                </span>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avg. List Size</span>
                  <span className="font-semibold">
                    {whitelists.length > 0 ? 
                      Math.round(whitelists.reduce((sum, list) => sum + list.addresses, 0) / whitelists.length) : 0
                    }
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Upload className="w-4 h-4 mr-2" />
                Import from CSV
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Export All Lists
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Merge Whitelists
              </Button>
            </CardContent>
          </Card>

          {/* Integration */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Integrations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Presale Integration</p>
                <p className="text-sm text-muted-foreground">
                  Use whitelists directly in your presale contracts.
                </p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Discord Bot</p>
                <p className="text-sm text-muted-foreground">
                  Sync whitelists with Discord role assignments.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Whitelister;