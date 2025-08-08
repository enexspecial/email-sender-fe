'use client';

import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function TestPage() {
  const { user, isAuthenticated, addNotification, logout } = useAppStore();

  const testNotification = () => {
    addNotification({
      type: 'success',
      title: 'Test Notification',
      message: 'This is a test notification!',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">EmailSender Test Page</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Authentication Status</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Is Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
            {user && (
              <div className="mt-4">
                <p>User: {user.firstName} {user.lastName}</p>
                <p>Email: {user.email}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Test Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button onClick={testNotification}>
              Test Success Notification
            </Button>
            <Button 
              variant="outline" 
              onClick={() => addNotification({
                type: 'error',
                title: 'Test Error',
                message: 'This is a test error notification!',
              })}
            >
              Test Error Notification
            </Button>
          </CardContent>
        </Card>

        {isAuthenticated && (
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="danger" onClick={logout}>
                Logout
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
