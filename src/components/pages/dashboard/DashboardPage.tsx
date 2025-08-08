import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Campaign } from '@/types';
import { 
  Users, 
  Mail, 
  TrendingUp, 
  TrendingDown,
  Eye,
  MousePointer,
  AlertTriangle,
  Plus
} from 'lucide-react';

// Mock data - replace with real API calls
const mockStats = {
  totalContacts: 12450,
  campaignsSent: 23,
  openRate: 24.5,
  clickRate: 3.2,
  bounceRate: 1.8,
  totalEmailsSent: 45600,
  activeSubscribers: 11890,
};

const mockRecentCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Weekly Newsletter #45',
    subject: 'Weekly Newsletter #45',
    fromName: 'EmailSender',
    fromEmail: 'newsletter@emailsender.com',
    replyTo: 'support@emailsender.com',
    templateId: 'template-1',
    recipientLists: ['list-1'],
    status: 'sent',
    sentAt: new Date('2024-01-15T10:30:00Z'),
    createdAt: new Date('2024-01-10T10:30:00Z'),
    totalRecipients: 2500,
    sentCount: 2500,
    openCount: 625,
    clickCount: 80,
    bounceCount: 25,
    unsubscribeCount: 5,
  },
  {
    id: '2',
    name: 'Product Launch Announcement',
    subject: 'Product Launch Announcement',
    fromName: 'EmailSender',
    fromEmail: 'newsletter@emailsender.com',
    replyTo: 'support@emailsender.com',
    templateId: 'template-2',
    recipientLists: ['list-2'],
    status: 'sending',
    sentAt: new Date('2024-01-14T14:00:00Z'),
    createdAt: new Date('2024-01-12T14:00:00Z'),
    totalRecipients: 5000,
    sentCount: 3000,
    openCount: 1200,
    clickCount: 150,
    bounceCount: 50,
    unsubscribeCount: 10,
  },
  {
    id: '3',
    name: 'Holiday Promotion',
    subject: 'Holiday Promotion',
    fromName: 'EmailSender',
    fromEmail: 'newsletter@emailsender.com',
    replyTo: 'support@emailsender.com',
    templateId: 'template-3',
    recipientLists: ['list-3'],
    status: 'draft',
    createdAt: new Date('2024-01-13T09:00:00Z'),
    totalRecipients: 0,
    sentCount: 0,
    openCount: 0,
    clickCount: 0,
    bounceCount: 0,
    unsubscribeCount: 0,
  },
];

const StatCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend = 'up' 
}: {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: 'up' | 'down';
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      {change && (
        <p className={`text-xs flex items-center mt-1 ${
          trend === 'up' ? 'text-green-600' : 'text-red-600'
        }`}>
          {trend === 'up' ? (
            <TrendingUp className="h-3 w-3 mr-1" />
          ) : (
            <TrendingDown className="h-3 w-3 mr-1" />
          )}
          {change}
        </p>
      )}
    </CardContent>
  </Card>
);

const CampaignRow = ({ campaign }: { campaign: Campaign }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sent':
        return <Badge variant="success">Sent</Badge>;
      case 'sending':
        return <Badge variant="warning">Sending</Badge>;
      case 'draft':
        return <Badge variant="secondary">Draft</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Not sent';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="flex items-center justify-between p-4 border-b last:border-b-0">
      <div className="flex-1">
        <div className="flex items-center space-x-3">
          <h4 className="font-medium">{campaign.name}</h4>
          {getStatusBadge(campaign.status)}
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Sent: {formatDate(campaign.sentAt?.toISOString() || null)}
        </p>
      </div>
      <div className="flex items-center space-x-6 text-sm">
        <div className="text-center">
          <div className="font-medium">{campaign.totalRecipients?.toLocaleString() || '0'}</div>
          <div className="text-gray-500">Recipients</div>
        </div>
        <div className="text-center">
          <div className="font-medium">{campaign.openCount?.toLocaleString() || '0'}</div>
          <div className="text-gray-500">Opens</div>
        </div>
        <div className="text-center">
          <div className="font-medium">{campaign.clickCount?.toLocaleString() || '0'}</div>
          <div className="text-gray-500">Clicks</div>
        </div>
      </div>
    </div>
  );
};

export function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s what&apos;s happening with your email campaigns.
          </p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>
          Create Campaign
        </Button>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Contacts"
          value={mockStats.totalContacts.toLocaleString()}
          change="+12% from last month"
          icon={Users}
          trend="up"
        />
        <StatCard
          title="Campaigns Sent"
          value={mockStats.campaignsSent}
          change="+3 this month"
          icon={Mail}
          trend="up"
        />
        <StatCard
          title="Open Rate"
          value={`${mockStats.openRate}%`}
          change="+2.1% from last month"
          icon={Eye}
          trend="up"
        />
        <StatCard
          title="Click Rate"
          value={`${mockStats.clickRate}%`}
          change="-0.5% from last month"
          icon={MousePointer}
          trend="down"
        />
      </div>

      {/* Additional stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Total Emails Sent"
          value={mockStats.totalEmailsSent.toLocaleString()}
          icon={Mail}
        />
        <StatCard
          title="Active Subscribers"
          value={mockStats.activeSubscribers.toLocaleString()}
          icon={Users}
        />
        <StatCard
          title="Bounce Rate"
          value={`${mockStats.bounceRate}%`}
          icon={AlertTriangle}
        />
      </div>

      {/* Recent campaigns */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Campaigns</CardTitle>
          <CardDescription>
            Your latest email campaigns and their performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-0">
            {mockRecentCampaigns.map((campaign) => (
              <CampaignRow key={campaign.id} campaign={campaign} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Plus className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium">New Campaign</h3>
                <p className="text-sm text-gray-500">Create a new email campaign</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Users className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium">Import Contacts</h3>
                <p className="text-sm text-gray-500">Add new contacts to your list</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Mail className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium">Create Template</h3>
                <p className="text-sm text-gray-500">Design a new email template</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-medium">View Analytics</h3>
                <p className="text-sm text-gray-500">Detailed campaign reports</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
