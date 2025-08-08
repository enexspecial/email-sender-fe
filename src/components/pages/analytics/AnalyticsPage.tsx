import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Eye,
  MousePointer,
  AlertTriangle,
  Users,
  Mail,
  Calendar,
  Download
} from 'lucide-react';
import { CampaignAnalytics } from '@/types';

// Mock analytics data
const mockAnalytics: CampaignAnalytics = {
  sent: 45600,
  delivered: 44800,
  opened: 11200,
  clicked: 1440,
  bounced: 800,
  unsubscribed: 360,
  openRate: 25.0,
  clickRate: 3.2,
  bounceRate: 1.8,
  unsubscribeRate: 0.8,
  deliveryRate: 98.2,
};

const mockCampaignPerformance = [
  {
    name: 'Weekly Newsletter #45',
    sent: 2500,
    opened: 625,
    clicked: 80,
    openRate: 25.0,
    clickRate: 3.2,
  },
  {
    name: 'Product Launch',
    sent: 5000,
    opened: 1200,
    clicked: 150,
    openRate: 24.0,
    clickRate: 3.0,
  },
  {
    name: 'Holiday Promotion',
    sent: 3000,
    opened: 900,
    clicked: 120,
    openRate: 30.0,
    clickRate: 4.0,
  },
  {
    name: 'Welcome Series',
    sent: 2000,
    opened: 600,
    clicked: 90,
    openRate: 30.0,
    clickRate: 4.5,
  },
];

const mockTimeSeriesData = [
  { date: '2024-01-01', sent: 1200, opened: 300, clicked: 40 },
  { date: '2024-01-02', sent: 1400, opened: 350, clicked: 45 },
  { date: '2024-01-03', sent: 1100, opened: 275, clicked: 35 },
  { date: '2024-01-04', sent: 1600, opened: 400, clicked: 50 },
  { date: '2024-01-05', sent: 1300, opened: 325, clicked: 42 },
  { date: '2024-01-06', sent: 1500, opened: 375, clicked: 48 },
  { date: '2024-01-07', sent: 1800, opened: 450, clicked: 55 },
];

export function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('7d');

  const getTrendIcon = (current: number, previous: number) => {
    if (current > previous) {
      return <TrendingUp className="h-4 w-4 text-green-600" />;
    } else if (current < previous) {
      return <TrendingDown className="h-4 w-4 text-red-600" />;
    }
    return null;
  };

  const getTrendColor = (current: number, previous: number) => {
    if (current > previous) return 'text-green-600';
    if (current < previous) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Track and analyze your email campaign performance
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Select date range"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Button variant="outline" leftIcon={<Download className="h-4 w-4" />}>
            Export Report
          </Button>
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.sent.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12.5% from last period
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Rate</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.openRate}%</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.1% from last period
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Click Rate</CardTitle>
            <MousePointer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.clickRate}%</div>
            <div className="flex items-center text-xs text-red-600 mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              -0.5% from last period
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.bounceRate}%</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              -0.3% from last period
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance overview */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Campaign Performance</CardTitle>
            <CardDescription>
              Top performing campaigns this period
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockCampaignPerformance.map((campaign, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{campaign.name}</div>
                    <div className="text-sm text-gray-500">
                      {campaign.sent.toLocaleString()} sent
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{campaign.openRate}%</div>
                    <div className="text-sm text-gray-500">
                      {campaign.clickRate}% click rate
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Engagement Metrics</CardTitle>
            <CardDescription>
              Key engagement indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  <span>Delivered</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{mockAnalytics.delivered.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">{mockAnalytics.deliveryRate}%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <span>Opened</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{mockAnalytics.opened.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">{mockAnalytics.openRate}%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                  <span>Clicked</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{mockAnalytics.clicked.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">{mockAnalytics.clickRate}%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                  <span>Bounced</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{mockAnalytics.bounced.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">{mockAnalytics.bounceRate}%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                  <span>Unsubscribed</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{mockAnalytics.unsubscribed.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">{mockAnalytics.unsubscribeRate}%</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Time series chart placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Over Time</CardTitle>
          <CardDescription>
            Email performance trends over the selected period
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Chart visualization would be implemented with Recharts</p>
              <p className="text-sm text-gray-400 mt-2">
                Showing data for {mockTimeSeriesData.length} days
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Geographic and device breakdown */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Countries</CardTitle>
            <CardDescription>
              Email opens by geographic location
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>United States</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                  <span className="text-sm font-medium">45%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>United Kingdom</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                  <span className="text-sm font-medium">25%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>Canada</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                  <span className="text-sm font-medium">15%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>Australia</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                  <span className="text-sm font-medium">10%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>Other</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                  </div>
                  <span className="text-sm font-medium">5%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Device Breakdown</CardTitle>
            <CardDescription>
              Email opens by device type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Desktop</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '55%' }}></div>
                  </div>
                  <span className="text-sm font-medium">55%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>Mobile</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                  <span className="text-sm font-medium">35%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>Tablet</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                  <span className="text-sm font-medium">10%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
