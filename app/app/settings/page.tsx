'use client';

import { useState } from 'react';
import { Moon, Sun, Download, Upload, Trash2, Loader2 } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { useStore } from '@/lib/store';
import { db, clearDB } from '@/lib/db';
import { toast } from 'sonner';
import { format } from 'date-fns';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { settings, subscriptions, setSettings } = useStore();
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleCurrencyChange = async (currency: string) => {
    if (!settings) return;

    const updated = { ...settings, currency };
    await db.userSettings.update(updated);
    setSettings(updated);
    toast.success('Currency updated');
  };

  const handleLiteModeChange = async (liteMode: boolean) => {
    if (!settings) return;

    const updated = { ...settings, liteMode };
    await db.userSettings.update(updated);
    setSettings(updated);
    toast.success(liteMode ? 'Lite mode enabled' : 'Lite mode disabled');
  };

  const handleExport = () => {
    setIsExporting(true);
    try {
      const data = {
        subscriptions,
        exportedAt: new Date().toISOString(),
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `subtrack-export-${format(new Date(), 'yyyy-MM-dd')}.json`;
      a.click();
      URL.revokeObjectURL(url);

      toast.success('Data exported successfully');
    } catch (error) {
      toast.error('Failed to export data');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportCSV = () => {
    try {
      const headers = ['Name', 'Category', 'Price', 'Currency', 'Cycle', 'Next Renewal', 'Status'];
      const rows = subscriptions.map((sub) => [
        sub.name,
        sub.category,
        sub.price.toString(),
        sub.currency,
        sub.cycle,
        format(new Date(sub.nextRenewalAt), 'yyyy-MM-dd'),
        sub.status,
      ]);

      const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `subtrack-export-${format(new Date(), 'yyyy-MM-dd')}.csv`;
      a.click();
      URL.revokeObjectURL(url);

      toast.success('CSV exported successfully');
    } catch (error) {
      toast.error('Failed to export CSV');
    }
  };

  const handleReset = async () => {
    try {
      await clearDB();
      toast.success('All data cleared');
      window.location.href = '/';
    } catch (error) {
      toast.error('Failed to clear data');
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 max-w-4xl space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">Manage your preferences and data</p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize how SubTrack looks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Theme</Label>
              <p className="text-sm text-muted-foreground">Select your preferred theme</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('light')}
              >
                <Sun className="h-4 w-4 mr-2" />
                Light
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('dark')}
              >
                <Moon className="h-4 w-4 mr-2" />
                Dark
              </Button>
              <Button
                variant={theme === 'system' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('system')}
              >
                System
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Lite Mode</Label>
              <p className="text-sm text-muted-foreground">Reduce animations for better performance</p>
            </div>
            <Switch
              checked={settings?.liteMode || false}
              onCheckedChange={handleLiteModeChange}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Customize your currency and regional settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Currency</Label>
              <p className="text-sm text-muted-foreground">Default currency for calculations</p>
            </div>
            <Select value={settings?.currency || 'TRY'} onValueChange={handleCurrencyChange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="TRY">TRY (₺)</SelectItem>
                <SelectItem value="USD">USD ($)</SelectItem>
                <SelectItem value="EUR">EUR (€)</SelectItem>
                <SelectItem value="GBP">GBP (£)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>Export or reset your subscription data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={handleExport} variant="outline" className="gap-2 flex-1" disabled={isExporting}>
              {isExporting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Export JSON
                </>
              )}
            </Button>
            <Button onClick={handleExportCSV} variant="outline" className="gap-2 flex-1">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>

          <div className="pt-4 border-t">
            <Button
              onClick={() => setShowResetDialog(true)}
              variant="destructive"
              className="gap-2 w-full sm:w-auto"
            >
              <Trash2 className="h-4 w-4" />
              Reset All Data
            </Button>
            <p className="text-sm text-muted-foreground mt-2">
              This will permanently delete all your subscriptions and settings
            </p>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset All Data</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all your subscriptions, settings, and data. This action cannot be undone.
              You will be signed out and redirected to the home page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleReset} className="bg-destructive text-destructive-foreground">
              Reset Everything
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
