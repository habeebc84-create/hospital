'use client';

/**
 * Hospital Management System - Admin Settings Page
 * Operate mode (Impeccable) - dense, functional, keyboard-first
 *
 * Settings are saved in this browser (localStorage) until a backend is connected.
 */

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Save, RotateCcw, Bell, Shield, Globe } from 'lucide-react';

interface Settings {
  hospitalName: string;
  tagline: string;
  address: string;
  phone: string;
  notifications: Record<string, boolean>;
  sessionTimeout: number;
  autoLock: number;
}

const DEFAULTS: Settings = {
  hospitalName: 'MediSys General Hospital',
  tagline: 'Your Health, Our Priority',
  address: '',
  phone: '',
  notifications: {
    'New patient bookings': true,
    'Booking confirmations sent': true,
    'Daily appointment summary': true,
    'Low slot inventory alerts': false,
  },
  sessionTimeout: 30,
  autoLock: 15,
};

const KEY = 'medisys-admin-settings-v1';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [message, setMessage] = useState('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setSettings({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {
      /* ignore broken saved settings */
    }
  }, []);

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((s) => ({ ...s, [key]: value }));
    setMessage('');
  };

  const save = () => {
    if (!settings.hospitalName.trim()) {
      setMessage('Hospital name is required.');
      return;
    }
    if (settings.sessionTimeout < 5 || settings.autoLock < 1) {
      setMessage('Session timeout must be at least 5 minutes and auto-lock at least 1 minute.');
      return;
    }
    window.localStorage.setItem(KEY, JSON.stringify(settings));
    setMessage('Saved in this browser.');
  };

  const reset = () => {
    window.localStorage.removeItem(KEY);
    setSettings(DEFAULTS);
    setMessage('Reset to defaults.');
  };

  const field = (id: keyof Settings, label: string, placeholder?: string) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`set-${id}`} className="text-sm font-medium text-neutral-700">{label}</label>
      <Input
        id={`set-${id}`}
        value={String(settings[id] ?? '')}
        placeholder={placeholder}
        onChange={(e) => update(id, e.target.value as never)}
      />
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Settings</h1>
        <p className="text-neutral-600">Configure the hospital management system (saved in this browser)</p>
      </div>

      <div className="space-y-4">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle as="h2">General Settings</CardTitle>
            <CardDescription>Hospital information and branding</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {field('hospitalName', 'Hospital Name')}
              {field('tagline', 'Tagline')}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {field('address', 'Address', 'Add the hospital address')}
              {field('phone', 'Phone', 'Add the hospital phone number')}
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle as="h2" className="flex items-center">
              <Bell className="h-5 w-5 mr-2" aria-hidden="true" />
              Notifications
            </CardTitle>
            <CardDescription>Which alerts staff should receive (alert sending isn&apos;t connected yet)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(settings.notifications).map(([label, on]) => (
                <div key={label} className="flex items-center justify-between gap-3">
                  <span id={`notif-${label}`} className="text-sm">{label}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-labelledby={`notif-${label}`}
                    onClick={() => update('notifications', { ...settings.notifications, [label]: !on })}
                    className={cn(
                      'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                      on ? 'bg-primary-600' : 'bg-neutral-300'
                    )}
                  >
                    <span
                      className={cn(
                        'inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform',
                        on ? 'translate-x-5' : 'translate-x-0.5'
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle as="h2" className="flex items-center">
              <Shield className="h-5 w-5 mr-2" aria-hidden="true" />
              Security
            </CardTitle>
            <CardDescription>Session limits (staff login isn&apos;t switched on in this demo)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="set-timeout" className="text-sm font-medium text-neutral-700">Session timeout (minutes)</label>
                <Input id="set-timeout" type="number" min={5} value={settings.sessionTimeout} onChange={(e) => update('sessionTimeout', Number(e.target.value))} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="set-autolock" className="text-sm font-medium text-neutral-700">Auto-lock (minutes)</label>
                <Input id="set-autolock" type="number" min={1} value={settings.autoLock} onChange={(e) => update('autoLock', Number(e.target.value))} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integrations */}
        <Card>
          <CardHeader>
            <CardTitle as="h2" className="flex items-center">
              <Globe className="h-5 w-5 mr-2" aria-hidden="true" />
              Integrations
            </CardTitle>
            <CardDescription>External systems</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['Database', 'Google Calendar', 'Email Notifications', 'SMS Alerts', 'Billing System'].map((name) => (
                <div key={name} className="flex items-center justify-between p-3 border rounded-md">
                  <span className="font-medium">{name}</span>
                  <Badge variant="outline" size="sm">Not connected</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Save Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={save}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
          <Button variant="outline" onClick={reset}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Default
          </Button>
          {message && (
            <p role="status" className="text-sm text-neutral-600">{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
