import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import { Coins, Image, Send, TrendingUp, DollarSign, Users } from 'lucide-react';
import Button from './ui/Button';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Projects',
      value: '0',
      description: 'Tokens & NFTs created',
      icon: Coins,
      change: '+0%',
    },
    {
      title: 'Total Value',
      value: '$0.00',
      description: 'Portfolio value',
      icon: DollarSign,
      change: '+0%',
    },
    {
      title: 'Distributions',
      value: '0',
      description: 'Airdrops completed',
      icon: Send,
      change: '+0%',
    },
    {
      title: 'Community',
      value: '0',
      description: 'Wallet addresses',
      icon: Users,
      change: '+0%',
    },
  ];

  const recentProjects = [
    // Empty state for now
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome to MemeMint Studio</h1>
        <p className="text-muted-foreground">
          Launch memecoins & NFTs with zero code, zero hassle. Get started by creating your first project.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">
                      {stat.description}
                    </p>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="card-gradient">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Coins className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">Create Token</CardTitle>
                <CardDescription>
                  Launch your memecoin in minutes
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Deploy ERC-20 tokens on multiple chains with customizable parameters.
            </p>
            <Button className="w-full">
              Get Started
            </Button>
          </CardContent>
        </Card>

        <Card className="card-gradient">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-secondary/20 rounded-lg flex items-center justify-center">
                <Image className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-lg">NFT Collection</CardTitle>
                <CardDescription>
                  Generate unique NFT collections
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Upload traits and generate thousands of unique NFTs with rarity settings.
            </p>
            <Button variant="secondary" className="w-full">
              Create NFTs
            </Button>
          </CardContent>
        </Card>

        <Card className="card-gradient">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <Send className="h-5 w-5 text-accent" />
              </div>
              <div>
                <CardTitle className="text-lg">Bulk Distribution</CardTitle>
                <CardDescription>
                  Airdrop to your community
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Send tokens or NFTs to multiple wallets in a single transaction.
            </p>
            <Button variant="outline" className="w-full">
              Start Airdrop
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Projects */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Projects</CardTitle>
          <CardDescription>
            Your latest token and NFT deployments
          </CardDescription>
        </CardHeader>
        <CardContent>
          {recentProjects.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No projects yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first token or NFT collection to get started.
              </p>
              <Button>
                Create Project
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Projects will be listed here */}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;