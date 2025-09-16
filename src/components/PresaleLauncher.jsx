import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/Tabs';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';
import { Rocket, Calendar, DollarSign, Users, Settings, TrendingUp } from 'lucide-react';

const PresaleLauncher = () => {
  const [presaleData, setPresaleData] = useState({
    projectName: '',
    tokenAddress: '',
    salePrice: '',
    hardCap: '',
    softCap: '',
    minContribution: '',
    maxContribution: '',
    startTime: '',
    endTime: '',
    whitelistOnly: false,
    selectedWhitelist: '',
    vestingEnabled: false,
    vestingPeriod: '',
  });

  const [activePresales, setActivePresales] = useState([
    {
      id: 1,
      name: 'DogeCoin Elite Presale',
      raised: 15.5,
      target: 50,
      participants: 128,
      status: 'active',
      timeLeft: '5d 12h'
    }
  ]);

  const whitelistOptions = [
    { value: 'early-supporters', label: 'Early Supporters (150 addresses)' },
    { value: 'community', label: 'Community Contributors (75 addresses)' },
  ];

  const vestingOptions = [
    { value: '0', label: 'No Vesting' },
    { value: '30', label: '30 Days' },
    { value: '90', label: '90 Days' },
    { value: '180', label: '6 Months' },
    { value: '365', label: '1 Year' },
  ];

  const handleInputChange = (field, value) => {
    setPresaleData(prev => ({ ...prev, [field]: value }));
  };

  const handleToggle = (field) => {
    setPresaleData(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const deployPresale = async () => {
    console.log('Deploying presale with data:', presaleData);
  };

  const estimatedCost = {
    gas: '0.01 ETH',
    platform: '$25.00',
    total: '$50.00'
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Presale Launcher</h1>
        <p className="text-muted-foreground">
          Launch secure and transparent presales for your token projects with built-in safeguards and automation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="w-5 h-5" />
                Presale Configuration
              </CardTitle>
              <CardDescription>
                Set up your token presale with custom parameters and safety features.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="basic">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="basic">Basic</TabsTrigger>
                  <TabsTrigger value="pricing">Pricing</TabsTrigger>
                  <TabsTrigger value="timing">Timing</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>

                <TabsContent value="basic" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Project Name</label>
                      <Input
                        placeholder="e.g., DogeCoin Elite"
                        value={presaleData.projectName}
                        onChange={(e) => handleInputChange('projectName', e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Token Contract Address</label>
                      <Input
                        placeholder="0x..."
                        value={presaleData.tokenAddress}
                        onChange={(e) => handleInputChange('tokenAddress', e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        The token contract that will be sold in this presale
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Soft Cap (ETH)</label>
                        <Input
                          placeholder="e.g., 10"
                          value={presaleData.softCap}
                          onChange={(e) => handleInputChange('softCap', e.target.value)}
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Minimum amount to consider presale successful
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Hard Cap (ETH)</label>
                        <Input
                          placeholder="e.g., 50"
                          value={presaleData.hardCap}
                          onChange={(e) => handleInputChange('hardCap', e.target.value)}
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Maximum amount that can be raised
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="pricing" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Sale Price (Tokens per ETH)</label>
                      <Input
                        placeholder="e.g., 1000000"
                        value={presaleData.salePrice}
                        onChange={(e) => handleInputChange('salePrice', e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        How many tokens participants get per 1 ETH
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Min Contribution (ETH)</label>
                        <Input
                          placeholder="e.g., 0.1"
                          value={presaleData.minContribution}
                          onChange={(e) => handleInputChange('minContribution', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Max Contribution (ETH)</label>
                        <Input
                          placeholder="e.g., 5"
                          value={presaleData.maxContribution}
                          onChange={(e) => handleInputChange('maxContribution', e.target.value)}
                        />
                      </div>
                    </div>

                    <Card className="bg-muted/30">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          Pricing Summary
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Token Price:</span>
                            <span>{presaleData.salePrice ? `${(1 / parseFloat(presaleData.salePrice)).toFixed(8)} ETH` : 'TBD'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Total Tokens for Sale:</span>
                            <span>{presaleData.hardCap && presaleData.salePrice ? 
                              (parseFloat(presaleData.hardCap) * parseFloat(presaleData.salePrice)).toLocaleString() : 'TBD'}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="timing" className="space-y-4">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Start Time</label>
                        <Input
                          type="datetime-local"
                          value={presaleData.startTime}
                          onChange={(e) => handleInputChange('startTime', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">End Time</label>
                        <Input
                          type="datetime-local"
                          value={presaleData.endTime}
                          onChange={(e) => handleInputChange('endTime', e.target.value)}
                        />
                      </div>
                    </div>

                    <Card className="bg-muted/30">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Timeline Preview
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Duration:</span>
                            <span>
                              {presaleData.startTime && presaleData.endTime ? 
                                `${Math.ceil((new Date(presaleData.endTime) - new Date(presaleData.startTime)) / (1000 * 60 * 60 * 24))} days` : 'TBD'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Launch:</span>
                            <span>{presaleData.startTime ? new Date(presaleData.startTime).toLocaleDateString() : 'TBD'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>End:</span>
                            <span>{presaleData.endTime ? new Date(presaleData.endTime).toLocaleDateString() : 'TBD'}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                      <div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary" />
                          <span className="font-medium">Whitelist Only</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Restrict presale to whitelisted addresses only</p>
                      </div>
                      <button
                        onClick={() => handleToggle('whitelistOnly')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          presaleData.whitelistOnly ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            presaleData.whitelistOnly ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    {presaleData.whitelistOnly && (
                      <div>
                        <label className="text-sm font-medium mb-2 block">Select Whitelist</label>
                        <Select
                          options={whitelistOptions}
                          value={presaleData.selectedWhitelist}
                          onChange={(value) => handleInputChange('selectedWhitelist', value)}
                          placeholder="Choose a whitelist"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                      <div>
                        <div className="flex items-center gap-2">
                          <Settings className="w-4 h-4 text-secondary" />
                          <span className="font-medium">Token Vesting</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Enable gradual token release after presale</p>
                      </div>
                      <button
                        onClick={() => handleToggle('vestingEnabled')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          presaleData.vestingEnabled ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            presaleData.vestingEnabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    {presaleData.vestingEnabled && (
                      <div>
                        <label className="text-sm font-medium mb-2 block">Vesting Period</label>
                        <Select
                          options={vestingOptions}
                          value={presaleData.vestingPeriod}
                          onChange={(value) => handleInputChange('vestingPeriod', value)}
                          placeholder="Select vesting duration"
                        />
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Active Presales */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Active Presales</CardTitle>
              <CardDescription>
                Monitor your ongoing presale campaigns
              </CardDescription>
            </CardHeader>
            <CardContent>
              {activePresales.length === 0 ? (
                <div className="text-center py-8">
                  <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No active presales</h3>
                  <p className="text-muted-foreground">
                    Deploy your first presale to start raising funds.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activePresales.map((presale) => (
                    <Card key={presale.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{presale.name}</h4>
                          <span className={`px-2 py-1 rounded text-xs ${
                            presale.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                          }`}>
                            {presale.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground block">Raised</span>
                            <span className="font-semibold">{presale.raised} ETH</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground block">Target</span>
                            <span className="font-semibold">{presale.target} ETH</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground block">Participants</span>
                            <span className="font-semibold">{presale.participants}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground block">Time Left</span>
                            <span className="font-semibold">{presale.timeLeft}</span>
                          </div>
                        </div>

                        <div className="mt-3">
                          <div className="w-full bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${(presale.raised / presale.target) * 100}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-xs text-muted-foreground mt-1">
                            <span>{((presale.raised / presale.target) * 100).toFixed(1)}% funded</span>
                            <span>{presale.target - presale.raised} ETH remaining</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Deploy */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Deploy Presale</CardTitle>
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
                onClick={deployPresale}
                disabled={!presaleData.projectName || !presaleData.tokenAddress || !presaleData.salePrice}
              >
                Deploy Presale
              </Button>
            </CardContent>
          </Card>

          {/* Security Features */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">🛡️ Security Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Automatic Refunds</p>
                <p className="text-muted-foreground">
                  If soft cap isn't reached, all funds are automatically refunded.
                </p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Liquidity Lock</p>
                <p className="text-muted-foreground">
                  Option to automatically lock liquidity after presale ends.
                </p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Anti-Bot Protection</p>
                <p className="text-muted-foreground">
                  Built-in protection against bot attacks and MEV.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Platform Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Presales</span>
                <span className="font-semibold">1,247</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Funds Raised</span>
                <span className="font-semibold">15,432 ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Success Rate</span>
                <span className="font-semibold text-green-400">94.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg. Raise</span>
                <span className="font-semibold">12.4 ETH</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PresaleLauncher;