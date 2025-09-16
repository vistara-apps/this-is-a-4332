import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/Tabs';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';
import Progress from './ui/Progress';
import { Image, Upload, Layers, Settings, Shuffle } from 'lucide-react';

const NFTGenerator = () => {
  const [collectionData, setCollectionData] = useState({
    name: '',
    symbol: '',
    description: '',
    blockchain: '',
    totalSupply: '',
    royalty: '5',
    baseUri: '',
  });

  const [traits, setTraits] = useState([]);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const blockchainOptions = [
    { value: 'ethereum', label: 'Ethereum' },
    { value: 'polygon', label: 'Polygon' },
    { value: 'arbitrum', label: 'Arbitrum' },
    { value: 'base', label: 'Base' },
  ];

  const handleInputChange = (field, value) => {
    setCollectionData(prev => ({ ...prev, [field]: value }));
  };

  const addTrait = () => {
    const newTrait = {
      id: Date.now(),
      name: '',
      rarity: 100,
      files: []
    };
    setTraits(prev => [...prev, newTrait]);
  };

  const updateTrait = (id, field, value) => {
    setTraits(prev => prev.map(trait => 
      trait.id === id ? { ...trait, [field]: value } : trait
    ));
  };

  const removeTrait = (id) => {
    setTraits(prev => prev.filter(trait => trait.id !== id));
  };

  const generateCollection = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    
    // Simulate generation process
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setGenerationProgress(i);
    }
    
    setIsGenerating(false);
  };

  const deployCollection = async () => {
    console.log('Deploying NFT collection:', collectionData);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">NFT Collection Generator</h1>
        <p className="text-muted-foreground">
          Create unique NFT collections with customizable traits and rarity settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Image className="w-5 h-5" />
                Collection Configuration
              </CardTitle>
              <CardDescription>
                Set up your NFT collection properties and generate unique assets.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="basic">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="traits">Traits & Layers</TabsTrigger>
                  <TabsTrigger value="generate">Generate</TabsTrigger>
                </TabsList>

                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Collection Name</label>
                      <Input
                        placeholder="e.g., Doge Warriors"
                        value={collectionData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Symbol</label>
                      <Input
                        placeholder="e.g., DOGWAR"
                        value={collectionData.symbol}
                        onChange={(e) => handleInputChange('symbol', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <Input
                      variant="textarea"
                      placeholder="Describe your NFT collection..."
                      value={collectionData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Blockchain</label>
                      <Select
                        options={blockchainOptions}
                        value={collectionData.blockchain}
                        onChange={(value) => handleInputChange('blockchain', value)}
                        placeholder="Select network"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Total Supply</label>
                      <Input
                        placeholder="e.g., 10000"
                        value={collectionData.totalSupply}
                        onChange={(e) => handleInputChange('totalSupply', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Royalty (%)</label>
                      <Select
                        options={[
                          { value: '0', label: '0%' },
                          { value: '2.5', label: '2.5%' },
                          { value: '5', label: '5%' },
                          { value: '7.5', label: '7.5%' },
                          { value: '10', label: '10%' },
                        ]}
                        value={collectionData.royalty}
                        onChange={(value) => handleInputChange('royalty', value)}
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="traits" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">Trait Layers</h3>
                    <Button onClick={addTrait} size="sm">
                      <Layers className="w-4 h-4 mr-2" />
                      Add Layer
                    </Button>
                  </div>

                  {traits.length === 0 ? (
                    <div className="text-center py-8">
                      <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">No traits added yet</h3>
                      <p className="text-muted-foreground mb-4">
                        Add trait layers to generate unique combinations for your NFTs.
                      </p>
                      <Button onClick={addTrait}>
                        Add Your First Trait
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {traits.map((trait) => (
                        <Card key={trait.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-4">
                              <Input
                                placeholder="Trait name (e.g., Background)"
                                value={trait.name}
                                onChange={(e) => updateTrait(trait.id, 'name', e.target.value)}
                                className="max-w-xs"
                              />
                              <Button
                                variant="destructive-outline"
                                size="sm"
                                onClick={() => removeTrait(trait.id)}
                              >
                                Remove
                              </Button>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="text-sm font-medium mb-2 block">Rarity Weight</label>
                                <Input
                                  type="number"
                                  placeholder="100"
                                  value={trait.rarity}
                                  onChange={(e) => updateTrait(trait.id, 'rarity', e.target.value)}
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium mb-2 block">Upload Assets</label>
                                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                                  <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                                  <p className="text-sm text-muted-foreground">
                                    Drop images or click to browse
                                  </p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="generate" className="space-y-4">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-4">Generation Settings</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-3 mb-2">
                              <Shuffle className="w-5 h-5 text-primary" />
                              <span className="font-medium">Randomization</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Generate unique combinations based on trait rarity weights.
                            </p>
                          </CardContent>
                        </Card>
                        
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-3 mb-2">
                              <Settings className="w-5 h-5 text-secondary" />
                              <span className="font-medium">Metadata</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Automatically generate JSON metadata for each NFT.
                            </p>
                          </CardContent>
                        </Card>
                      </div>
                    </div>

                    {isGenerating && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Generating collection...</span>
                          <span>{generationProgress}%</span>
                        </div>
                        <Progress value={generationProgress} />
                      </div>
                    )}

                    <div className="flex gap-4">
                      <Button 
                        onClick={generateCollection}
                        disabled={traits.length === 0 || isGenerating}
                        className="flex-1"
                      >
                        {isGenerating ? 'Generating...' : 'Generate Collection'}
                      </Button>
                      <Button 
                        variant="outline"
                        disabled={generationProgress !== 100}
                      >
                        Preview
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Collection Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Collection Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Trait Layers</span>
                <span>{traits.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Possible Combinations</span>
                <span>{traits.length > 0 ? Math.pow(10, traits.length).toLocaleString() : '0'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Planned Supply</span>
                <span>{collectionData.totalSupply || '0'}</span>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between font-semibold">
                  <span>Uniqueness</span>
                  <span className="text-primary">
                    {traits.length > 0 && collectionData.totalSupply ? 
                      (Math.min(100, (parseInt(collectionData.totalSupply) / Math.pow(10, traits.length)) * 100)).toFixed(1) : '0'
                    }%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Deploy */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Deploy Collection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Gas Fee</span>
                <span>~0.01 ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Platform Fee</span>
                <span>$25.00</span>
              </div>
              <div className="border-t border-border pt-2">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>~$50.00</span>
                </div>
              </div>
              <Button 
                className="w-full" 
                onClick={deployCollection}
                disabled={!collectionData.name || !collectionData.blockchain || generationProgress !== 100}
              >
                Deploy Collection
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NFTGenerator;