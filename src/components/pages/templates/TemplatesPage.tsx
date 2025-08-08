import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { 
  FileText, 
  Plus, 
  Search, 
  Copy,
  Trash2,
  Edit,
  Eye,
  Tag,
  Calendar
} from 'lucide-react';
import { EmailTemplate } from '@/types';

// Mock templates data
const mockTemplates: EmailTemplate[] = [
  {
    id: '1',
    name: 'Newsletter Template',
    subject: 'Weekly Newsletter',
    htmlContent: '<div>Newsletter content here</div>',
    textContent: 'Newsletter content here',
    previewText: 'Stay updated with our latest news and updates',
    category: 'Newsletter',
    variables: [
      { name: 'firstName', description: 'Customer first name', defaultValue: '', required: true },
      { name: 'companyName', description: 'Company name', defaultValue: 'EmailSender', required: false },
    ],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Welcome Email',
    subject: 'Welcome to EmailSender!',
    htmlContent: '<div>Welcome email content here</div>',
    textContent: 'Welcome email content here',
    previewText: 'Welcome to our platform!',
    category: 'Welcome',
    variables: [
      { name: 'firstName', description: 'Customer first name', defaultValue: '', required: true },
      { name: 'activationLink', description: 'Account activation link', defaultValue: '', required: true },
    ],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-12'),
  },
  {
    id: '3',
    name: 'Promotional Offer',
    subject: 'Special Offer - 50% Off!',
    htmlContent: '<div>Promotional content here</div>',
    textContent: 'Promotional content here',
    previewText: 'Don\'t miss out on our special offer',
    category: 'Promotional',
    variables: [
      { name: 'firstName', description: 'Customer first name', defaultValue: '', required: true },
      { name: 'discountCode', description: 'Discount code', defaultValue: 'SAVE50', required: false },
      { name: 'expiryDate', description: 'Offer expiry date', defaultValue: '', required: true },
    ],
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
  },
  {
    id: '4',
    name: 'Event Invitation',
    subject: 'You\'re Invited to Our Event',
    htmlContent: '<div>Event invitation content here</div>',
    textContent: 'Event invitation content here',
    previewText: 'Join us for an exciting event',
    category: 'Event',
    variables: [
      { name: 'firstName', description: 'Customer first name', defaultValue: '', required: true },
      { name: 'eventName', description: 'Event name', defaultValue: '', required: true },
      { name: 'eventDate', description: 'Event date', defaultValue: '', required: true },
      { name: 'eventLocation', description: 'Event location', defaultValue: '', required: true },
    ],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: '5',
    name: 'Password Reset',
    subject: 'Reset Your Password',
    htmlContent: '<div>Password reset content here</div>',
    textContent: 'Password reset content here',
    previewText: 'Reset your password securely',
    category: 'Transactional',
    variables: [
      { name: 'firstName', description: 'Customer first name', defaultValue: '', required: true },
      { name: 'resetLink', description: 'Password reset link', defaultValue: '', required: true },
      { name: 'expiryTime', description: 'Link expiry time', defaultValue: '24 hours', required: false },
    ],
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03'),
  },
];

const categoryColors = {
  Newsletter: 'primary',
  Welcome: 'success',
  Promotional: 'warning',
  Event: 'info',
  Transactional: 'secondary',
  Announcement: 'default',
  Custom: 'outline',
} as const;

export function TemplatesPage() {
  const [templates, setTemplates] = useState<EmailTemplate[]>(mockTemplates);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDuplicateTemplate = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      const newTemplate = {
        ...template,
        id: Date.now().toString(),
        name: `${template.name} (Copy)`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setTemplates(prev => [newTemplate, ...prev]);
    }
  };

  const handleDeleteTemplate = (templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
  };

  const getCategoryColor = (category: string) => {
    return categoryColors[category as keyof typeof categoryColors] || 'default';
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Templates</h1>
          <p className="text-muted-foreground">
            Design and manage your email templates
          </p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>
          Create Template
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{templates.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Newsletter</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {templates.filter(t => t.category === 'Newsletter').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Promotional</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {templates.filter(t => t.category === 'Promotional').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactional</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {templates.filter(t => t.category === 'Transactional').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Templates grid */}
      <Card>
        <CardHeader>
          <CardTitle>Template Library</CardTitle>
          <CardDescription>
            Browse and manage your email templates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search templates..."
                leftIcon={<Search className="h-4 w-4" />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>
              <option value="Newsletter">Newsletter</option>
              <option value="Welcome">Welcome</option>
              <option value="Promotional">Promotional</option>
              <option value="Event">Event</option>
              <option value="Transactional">Transactional</option>
              <option value="Announcement">Announcement</option>
              <option value="Custom">Custom</option>
            </select>
          </div>

          {/* Templates grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {template.subject}
                      </CardDescription>
                    </div>
                    <Badge variant={getCategoryColor(template.category)}>
                      {template.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    {template.previewText}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="text-xs text-gray-500">
                      Variables: {template.variables.length}
                    </div>
                    <div className="text-xs text-gray-500">
                      Created: {template.createdAt.toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-500">
                      Updated: {template.updatedAt.toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleDuplicateTemplate(template.id)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => handleDeleteTemplate(template.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No templates found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
