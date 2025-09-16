import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/Tabs';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';
import Progress from './ui/Progress';
import { Send, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const BulkSender = () => {
  const [distributionData, setDistributionData] = useState({
    type: '',
    contractAddress: '',
    amount: '',
    recipients: '',
  });

  const [csvData, setCsvData] = useState([]);
  const [distributionProgress, setDistributionProgress] = useState(0);
  const [isDistributing, setIsDistributing] = useState(false);
  const [distributionResults, setDistributionResults] = useState(null);

  const distributionTypes = [
    { value: 'token', label: 'Token Distribution' },
    { value: 'nft', label: 'NFT Distribution' },
    { value: 'native', label: 'Native Currency (ETH, MATIC, etc.)' },
  ];

  const handleInputChange = (field, value) => {
    setDistributionData(prev => ({ ...prev, [field]: value }));
  };

  const parseCSV = (csvText) => {
    const lines = csvText.split('\n').filter(line => line.trim());
    const data = lines.map((line, index) => {
      const [address, amount] = line.split(',').map(item => item.trim());
      return {
        id: index,
        address,
        amount: amount || distributionData.amount,
        status: 'pending'
      };
    });
    setCsvData(data);
  };

  const startDistribution = async () => {
    setIsDistributing(true);
    setDistributionProgress(0);
    
    const results = {
      successful: 0,
      failed: 0,
      transactions: []
    };

    // Simulate distribution process
    for (let i = 0; i < csvData.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Simulate success/failure
      const success = Math.random() > 0.1; // 90% success rate
      
      if (success) {
        results.successful++;
        results.transactions.push({
          address: csvData[i].address,
          amount: csvData[i].amount,
          status: 'success',
          txHash: `0x${Math.random().toString(16).substr(2, 8)}`
        });
      } else {
        results.failed++;
        results.transactions.push({
          address: csvData[i].address,
          amount: csvData[i].amount,
          status: 'failed',
          error: 'Insufficient gas'
        });
      }
      
      setDistributionProgress(((i + 1) / csvData.length) * 100);
    }
    
    setDistributionResults(results);
    setIsDistributing(false);
  };

  const estimatedCost = {
    gasPerTransaction: '0.001 ETH',
    totalTransactions: csvData.length,
    totalGas: `${(csvData.length * 0.001).toFixed(3)} ETH`,
    platformFee: '$5.00'
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Bulk Token & NFT Sender</h1>
        <p className="text-muted-foreground">
          Distribute tokens or NFTs to multiple recipients in batched transactions to save on gas fees.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="w-5 h-5" />
                Distribution Setup
              </CardTitle>
              <CardDescription>
                Configure your bulk distribution parameters and recipient list.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="setup">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="setup">Setup</TabsTrigger>
                  <TabsTrigger value="recipients">Recipients</TabsTrigger>
                  <TabsTrigger value="distribute">Distribute</TabsTrigger>
                </TabsList>

                <TabsContent value="setup" className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Distribution Type</label>
                    <Select
                      options={distributionTypes}
                      value={distributionData.type}
                      onChange={(value) => handleInputChange('type', value)}
                      placeholder="Select what you want to distribute"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      {distributionData.type === 'native' ? 'Native Currency' : 'Contract Address'}
                    </label>
                    <Input
                      placeholder={distributionData.type === 'native' ? 'ETH, MATIC, etc.' : '0x...'}
                      value={distributionData.contractAddress}
                      onChange={(e) => handleInputChange('contractAddress', e.target.value)}
                      disabled={distributionData.type === 'native'}
                    />
                  </div>

                  {distributionData.type !== 'nft' && (
                    <div>
                      <label className="text-sm font-medium mb-2 block">Amount per Recipient</label>
                      <Input
                        placeholder="e.g., 100"
                        value={distributionData.amount}
                        onChange={(e) => handleInputChange('amount', e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Leave empty to specify individual amounts in CSV
                      </p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="recipients" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Upload Recipients CSV</label>
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Drop your CSV file or click to browse
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Format: address,amount (one per line)
                        </p>
                        <Button variant="outline" size="sm" className="mt-3">
                          Choose File
                        </Button>
                      </div>
                    </div>

                    <div className="text-center text-muted-foreground">or</div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Paste Addresses</label>
                      <Input
                        variant="textarea"
                        placeholder="0x123...,100&#10;0x456...,150&#10;0x789...,200"
                        value={distributionData.recipients}
                        onChange={(e) => {
                          handleInputChange('recipients', e.target.value);
                          if (e.target.value) parseCSV(e.target.value);
                        }}
                        className="min-h-[120px]"
                      />
                    </div>

                    {csvData.length > 0 && (
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-medium">Recipients Preview</span>
                            <span className="text-sm text-muted-foreground">
                              {csvData.length} addresses
                            </span>
                          </div>
                          <div className="max-h-48 overflow-y-auto space-y-2">
                            {csvData.slice(0, 5).map((item) => (
                              <div key={item.id} className="flex justify-between text-sm">
                                <span className="font-mono">{item.address.slice(0, 10)}...</span>
                                <span>{item.amount}</span>
                              </div>
                            ))}
                            {csvData.length > 5 && (
                              <div className="text-center text-sm text-muted-foreground">
                                ... and {csvData.length - 5} more
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="distribute" className="space-y-4">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-4">Distribution Summary</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="text-2xl font-bold text-primary">
                              {csvData.length}
                            </div>
                            <div className="text-sm text-muted-foreground">Recipients</div>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardContent className="p-4">
                            <div className="text-2xl font-bold text-secondary">
                              {csvData.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0)}
                            </div>
                            <div className="text-sm text-muted-foreground">Total Amount</div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>

                    {isDistributing && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Distributing tokens...</span>
                          <span>{distributionProgress.toFixed(0)}%</span>
                        </div>
                        <Progress value={distributionProgress} />
                      </div>
                    )}

                    {distributionResults && (
                      <Card>
                        <CardContent className="p-4">
                          <h4 className="font-medium mb-3">Distribution Results</h4>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm">
                                Successful: {distributionResults.successful}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 text-red-500" />
                              <span className="text-sm">
                                Failed: {distributionResults.failed}
                              </span>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" className="w-full">
                            <FileText className="w-4 h-4 mr-2" />
                            Download Report
                          </Button>
                        </CardContent>
                      </Card>
                    )}

                    <Button 
                      onClick={startDistribution}
                      disabled={csvData.length === 0 || isDistributing}
                      className="w-full"
                    >
                      {isDistributing ? 'Distributing...' : 'Start Distribution'}
                    </Button>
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
              <CardTitle className="text-lg">Cost Estimate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Gas per TX</span>
                <span>{estimatedCost.gasPerTransaction}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transactions</span>
                <span>{estimatedCost.totalTransactions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Gas</span>
                <span>{estimatedCost.totalGas}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Platform Fee</span>
                <span>{estimatedCost.platformFee}</span>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between font-semibold">
                  <span>Total Cost</span>
                  <span>~${((parseFloat(estimatedCost.totalGas) * 2000) + 5).toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">💡 Pro Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Batch Optimization</p>
                <p className="text-muted-foreground">
                  We automatically batch transactions to minimize gas costs.
                </p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">CSV Format</p>
                <p className="text-muted-foreground">
                  Use format: address,amount for custom amounts per recipient.
                </p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="font-medium mb-1">Failed Transactions</p>
                <p className="text-muted-foreground">
                  You only pay gas for successful transactions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BulkSender;