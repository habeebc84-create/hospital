/**
 * Hospital Management System - Admin Settings Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 */

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Save, RotateCcw, Bell, Shield, Database, Globe } from 'lucide-react';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Settings</h1>
        <p className="text-neutral-600">Configure hospital management system</p>
      </div>

      {/* Settings Categories */}
      <div className="space-y-4">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle>General Settings</CardTitle>
            <CardDescription>Hospital information and branding</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5">Hospital Name</label>
                <Input defaultValue="MediSys General Hospital" />
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5">Tagline</label>
                <Input defaultValue="Your Health, Our Priority" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5">Address</label>
                <Input defaultValue="123 Medical Center Drive, Cityville, ST 12345" />
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5">Phone</label>
                <Input defaultValue="+1 (555) 123-4567" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle>
              <Bell className="h-5 w-5 mr-2 inline-block" />
              Notifications
            </CardTitle>
            <CardDescription>Control how and when you receive alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {[
                { label: 'New patient bookings', setting: 'on' },
                { label: 'Booking confirmations sent', setting: 'on' },
                { label: 'Daily appointment summary', setting: 'on' },
                { label: 'Low slot inventory alerts', setting: 'off' },
              ].map((item) => (
                <div className="flex items-center justify-between">
                  <span className="text-sm">{item.label}</span>
                  <label className="relative inline-flex h-6 w-11 items-center">
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={item.setting === 'on'}
                    />
                    <span
                      className={cn(
                        'inline-flex h-5 w-5 rounded-full transition-colors',
                        item.setting === 'on' ? 'bg-primary-600' : 'bg-neutral-200'
                      )}
                    >
                      <span
                        className={cn(
                          'relative inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform',
                          item.setting === 'on' && 'translate-x-5'
                        )}
                      />
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle>
              <Shield className="h-5 w-5 mr-2 inline-block" />
              Security
            </CardTitle>
            <CardDescription>Manage authentication and access controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5">Session Timeout</label>
                <Input type="number" defaultValue="30" /> minutes
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5">Auto-lock</label>
                <Input type="number" defaultValue="15" /> minutes
              </div>
            </div>
            <div className="pt-2 border-t border-neutral-200">
              <Button variant="outline" className="w-full md:w-auto">
                Change Admin Password
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card>
          <CardHeader>
            <CardTitle>System</CardTitle>
            <CardDescription>Data backup, integration, and system options</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5">Backup Schedule</label>
                <Input value="Daily at 2:00 AM" readOnly className="bg-neutral-50" />
              </div>
              <div>
                <label className="text-sm font-medium text-neutral-700 mb-1.5">Last Backup</label>
                <Input value="Jan 28, 2024" readOnly className="bg-neutral-50" />
              </div>
            </div>
            <div className="flex gap-2 pt-2 border-t border-neutral-200">
              <Button variant="outline" size="sm">
                <Database className="h-4 w-4 mr-2" />
                Run Manual Backup
              </Button>
              <Button variant="outline" size="sm">
                <RotateCcw className="h-4 w-4 mr-2" />
                Restore from Backup
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Integrations */}
        <Card>
          <CardHeader>
            <CardTitle>
              <Globe className="h-5 w-5 mr-2 inline-block" />
              Integrations
            </CardTitle>
            <CardDescription>Connect with external systems</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: 'Google Calendar', connected: true, icon: '📅' },
                { name: 'Email Notifications', connected: true, icon: '📧' },
                { name: 'SMS Alerts', connected: false, icon: '📱' },
                { name: 'Billing System', connected: false, icon: '💳' },
              ].map((integration) => (
                <div className="flex items-center justify-between p-3 border rounded-md">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{integration.icon}</span>
                    <span className="font-medium">{integration.name}</span>
                  </div>
                  {integration.connected ? (
                    <Badge variant="success" size="sm">Connected</Badge>
                  ) : (
                    <Button variant="outline" size="sm">Connect</Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Save Actions */}
        <div className="flex gap-2">
          <Button>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
          <Button variant="outline">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Default
          </Button>
        </div>
      </div>
    </div>
  );
}