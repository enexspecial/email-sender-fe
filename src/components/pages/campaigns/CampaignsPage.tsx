import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { 
  Mail, 
  Plus, 
  Search, 
  Play,
  Pause,
  Copy,
  Trash2,
  Edit,
  Eye,
  BarChart3,
  Calendar,
  Users
} from 'lucide-react';
import { Campaign } from '@/types';

// Mock campaigns data
const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Weekly Newsletter #45',
    subject: 'This Week in Tech: Latest Updates',
    fromName: 'EmailSender Team',
    fromEmail: 'newsletter@emailsender.com',
    replyTo: 'support@emailsender.com',
    templateId: 'template-1',
    recipientLists: ['all-subscribers'],
    status: 'sent',
    createdAt: new Date('2024-01-15'),
    sentAt: new Date('2024-01-15T10:30:00Z'),
    totalRecipients: 2500,
    sentCount: 2500,
    openCount: 625,
    clickCount: 80,
    bounceCount: 25,
    unsubscribeCount: 15,
  },
  {
    id: '2',
    name: 'Product Launch Announcement',
    subject: 'Introducing Our New Platform',
    fromName: 'EmailSender Team',
    fromEmail: 'marketing@emailsender.com',
    replyTo: 'support@emailsender.com',
    templateId: 'template-2',
    recipientLists: ['customers', 'prospects'],
    status: 'sending',
    createdAt: new Date('2024-01-14'),
    scheduledAt: new Date('2024-01-14T14:00:00Z'),
    totalRecipients: 5000,
    sentCount: 3200,
    openCount: 1200,
    clickCount: 150,
    bounceCount: 50,
    unsubscribeCount: 30,
  },
  {
    id: '3',
    name: 'Holiday Promotion',
    subject: 'Special Holiday Offers - 50% Off!',
    fromName: 'EmailSender Team',
    fromEmail: 'promotions@emailsender.com',
    replyTo: 'support@emailsender.com',
    templateId: 'template-3',
    recipientLists: ['customers'],
    status: 'draft',
    createdAt: new Date('2024-01-13'),
  },
  {
    id: '4',
    name: 'Welcome Series - Day 1',
    subject: 'Welcome to EmailSender!',
    fromName: 'EmailSender Team',
    fromEmail: 'welcome@emailsender.com',
    replyTo: 'support@emailsender.com',
    templateId: 'template-4',
    recipientLists: ['new-subscribers'],
    status: 'scheduled',
    createdAt: new Date('2024-01-12'),
    scheduledAt: new Date('2024-01-20T09:00:00Z'),
  },
  {
    id: '5',
    name: 'Monthly Digest',
    subject: 'Your Monthly Email Marketing Insights',
    fromName: 'EmailSender Team',
    fromEmail: 'insights@emailsender.com',
    replyTo: 'support@emailsender.com',
    templateId: 'template-5',
    recipientLists: ['active-users'],
    status: 'paused',
    createdAt: new Date('2024-01-10'),
    totalRecipients: 3000,
    sentCount: 1500,
    openCount: 450,
    clickCount: 60,
    bounceCount: 20,
    unsubscribeCount: 10,
  },
];

const statusColors = {
  draft: 'secondary',
  scheduled: 'info',
  sending: 'warning',
  sent: 'success',
  paused: 'destructive',
} as const;

export function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || campaign.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDuplicateCampaign = (campaignId: string) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (campaign) {
      const newCampaign = {
        ...campaign,
        id: Date.now().toString(),
        name: `${campaign.name} (Copy)`,
        status: 'draft' as const,
        createdAt: new Date(),
        sentAt: undefined,
        scheduledAt: undefined,
        totalRecipients: undefined,
        sentCount: undefined,
        openCount: undefined,
        clickCount: undefined,
        bounceCount: undefined,
        unsubscribeCount: undefined,
      };
      setCampaigns(prev => [newCampaign, ...prev]);
    }
  };

  const handleDeleteCampaign = (campaignId: string) => {
    setCampaigns(prev => prev.filter(c => c.id !== campaignId));
  };

  const handleStatusChange = (campaignId: string, newStatus: Campaign['status']) => {
    setCampaigns(prev => prev.map(c => 
      c.id === campaignId ? { ...c, status: newStatus } : c
    ));
  };

  const getOpenRate = (campaign: Campaign) => {
    if (!campaign.sentCount || campaign.sentCount === 0) return 0;
    return ((campaign.openCount || 0) / campaign.sentCount * 100).toFixed(1);
  };

  const getClickRate = (campaign: Campaign) => {
    if (!campaign.sentCount || campaign.sentCount === 0) return 0;
    return ((campaign.clickCount || 0) / campaign.sentCount * 100).toFixed(1);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground">
            Create and manage your email campaigns
          </p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>
          Create Campaign
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaigns.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sent</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {campaigns.filter(c => c.status === 'sent').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Draft</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {campaigns.filter(c => c.status === 'draft').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {campaigns.filter(c => c.status === 'scheduled').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaigns list */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign List</CardTitle>
          <CardDescription>
            Manage and track your email campaigns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search campaigns..."
                leftIcon={<Search className="h-4 w-4" />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Filter by status"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="sending">Sending</option>
              <option value="sent">Sent</option>
              <option value="paused">Paused</option>
            </select>
          </div>

          {/* Campaigns table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 font-medium">Campaign</th>
                  <th className="text-left p-2 font-medium">Status</th>
                  <th className="text-left p-2 font-medium">Recipients</th>
                  <th className="text-left p-2 font-medium">Performance</th>
                  <th className="text-left p-2 font-medium">Created</th>
                  <th className="text-left p-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="border-b hover:bg-gray-50">
                    <td className="p-2">
                      <div>
                        <div className="font-medium">{campaign.name}</div>
                        <div className="text-sm text-gray-500">{campaign.subject}</div>
                      </div>
                    </td>
                    <td className="p-2">
                      <Badge variant={statusColors[campaign.status]}>
                        {campaign.status}
                      </Badge>
                    </td>
                    <td className="p-2">
                      <div className="text-sm">
                        {campaign.totalRecipients ? (
                          <div>
                            <div className="font-medium">{campaign.totalRecipients.toLocaleString()}</div>
                            {campaign.sentCount && (
                              <div className="text-gray-500">
                                {campaign.sentCount.toLocaleString()} sent
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-500">Not set</span>
                        )}
                      </div>
                    </td>
                    <td className="p-2">
                      {campaign.sentCount && campaign.sentCount > 0 ? (
                        <div className="text-sm">
                          <div>Open: {getOpenRate(campaign)}%</div>
                          <div>Click: {getClickRate(campaign)}%</div>
                        </div>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </td>
                    <td className="p-2 text-sm text-gray-500">
                      {campaign.createdAt.toLocaleDateString()}
                    </td>
                    <td className="p-2">
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="ghost">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDuplicateCampaign(campaign.id)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        {campaign.status === 'sending' && (
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleStatusChange(campaign.id, 'paused')}
                          >
                            <Pause className="h-4 w-4" />
                          </Button>
                        )}
                        {campaign.status === 'paused' && (
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleStatusChange(campaign.id, 'sending')}
                          >
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDeleteCampaign(campaign.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredCampaigns.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No campaigns found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
