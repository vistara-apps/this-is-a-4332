import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/Tabs';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';
import { Coins, Zap, Shield, Info } from 'lucide-react';

const TokenCreator = () => {
  const [tokenData, setTokenData] = useState({
    name: '',
    symbol: '',
    totalSupply: '',
    decimals: '18',
    blockchain: '',
    mintable: false,
    burnable: false,
    pausable: false,
    maxTransactionAmount: '',
    maxWalletAmount: '',
  });

  const blockchainOptions = [
    { value: 'ethereum', label: 'Ethereum' },
    { value: 'polygon', label: 'Polygon' },
    { value: 'bsc', label: 'Binance Smart Chain' },
    { value: 'arbitrum', label: 'Arbitrum' },
    { value: 'base', label: 'Base' },
  ];

  const handleInputChange = (field, value) => {
    setTokenData(prev => ({ ...prev, [field]: value }));
  };

  const handleFeatureToggle = (feature) => {
    setTokenData(prev => ({ ...prev, [feature]: !prev[feature] }));
  };

  const deployToken = async () => {
    // Implementation for token deployment
    console.log('Deploying token with data:', tokenData);
  };

  const estimatedCost = {
    gas: '0.005 ETH',
    platform: '$10.00',
    total: '$25.00'
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Token Creator</h1>
        <p className="text-muted-foreground">
          Create and deploy your custom token across multiple blockchains with zero coding required.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coins className="w-5 h-5" />
                Token Configuration
              </CardTitle>
              <CardDescription>
                Define your token's basic properties and deployment parameters.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="basic">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="limits">Limits</TabsTrigger>
                </TabsList>

                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Token Name</label>
                      <Input
                        placeholder="e.g., DogeCoin Elite"
                        value={tokenData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Token Symbol</label>
                      <Input
                        placeholder="e.g., DOGE"
                        value={tokenData.symbol}
                        onChange={(e) => handleInputChange('symbol', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Total Supply</label>
                      <Input
                        placeholder="e.g., 1000000000"
                        value={tokenData.totalSupply}
                        onChange={(e) => handleInputChange('totalSupply', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Decimals</label>
                      <Select
                        options={[
                          { value: '9', label: '9 decimals' },
                          { value: '18', label: '18 decimals (standard)' },
                        ]}
                        value={tokenData.decimals}
                        onChange={(value) => handleInputChange('decimals', value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Blockchain</label>
                    <Select
                      options={blockchainOptions}
                      value={tokenData.blockchain}
                      onChange={(value) => handleInputChange('blockchain', value)}
                      placeholder="Select blockchain network"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="features" className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                      <div>
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-primary" />
                          <span className="font-medium">Mintable</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Allow creating new tokens after deployment</p>
                      </div>
                      <button
                        onClick={() => handleFeatureToggle('mintable')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          tokenData.mintable ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            tokenData.mintable ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                      <div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-destructive" />
                          <span className="font-medium">Burnable</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Allow token holders to burn their tokens</p>
                      </div>
                      <button
                        onClick={() => handleFeatureToggle('burnable')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          tokenData.burnable ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            tokenData.burnable ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                      <div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-secondary" />
                          <span className="font-medium">Pausable</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Allow pausing all token transfers</p>
                      </div>
                      <button
                        onClick={() => handleFeatureToggle('pausable')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          tokenData.pausable ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            tokenData.pausable ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="limits" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Max Transaction Amount</label>
                      <Input
                        placeholder="e.g., 10000 (optional)"
                        value={tokenData.maxTransactionAmount}
                        onChange={(e) => handleInputChange('maxTransactionAmount', e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Maximum tokens that can be transferred in a single transaction
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Max Wallet Amount</label>
                      <Input
                        placeholder="e.g., 50000 (optional)"
                        value={tokenData.maxWalletAmount}
                        onChange={(e) => handleInputChange('maxWalletAmount', e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Maximum tokens a single wallet can hold
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Cost Estimate */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Deployment Cost</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Gas Fee</span>
                <span>{estimatedCost.gas}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Platform Fee</span>
                <span>{estimatedCost.platform}</span>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{estimatedCost.total}</span>
                </div>
              </div>
              <Button 
                className="w-full" 
                onClick={deployToken}
                disabled={!tokenData.name || !tokenData.symbol || !tokenData.totalSupply || !tokenData.blockchain}
              >
                Deploy Token
              </Button>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Info className="w-4 h-4" />
                Important Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Smart Contract Security</p>
                <p className="text-muted-foreground">All contracts are based on OpenZeppelin standards and have been audited.</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Immutable Deployment</p>
                <p className="text-muted-foreground">Once deployed, token parameters cannot be changed unless specific features are enabled.</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Verification</p>
                <p className="text-muted-foreground">Your contract will be automatically verified on block explorers.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TokenCreator;