'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { Plus, Download, TrendingUp, Calendar, Wallet, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useStore } from '@/lib/store';
import {
  calculateMonthlySpend,
  calculateYearlyProjection,
  calculateNext30Days,
  getRenewalsSoon,
  getMonthlyTrend,
  formatCurrency,
} from '@/lib/calculations';
import { format, formatDistanceToNow } from 'date-fns';

export default function OverviewPage() {
  const { subscriptions, settings, isLoading } = useStore();

  const baseCurrency = settings?.currency || 'TRY';

  const stats = useMemo(() => {
    return {
      monthlyTotal: calculateMonthlySpend(subscriptions, baseCurrency),
      next30Days: calculateNext30Days(subscriptions, baseCurrency),
      yearlyProjection: calculateYearlyProjection(subscriptions, baseCurrency),
      activeCount: subscriptions.filter((s) => s.status === 'active').length,
    };
  }, [subscriptions, baseCurrency]);

  const renewalsSoon = useMemo(() => {
    return getRenewalsSoon(subscriptions, 7);
  }, [subscriptions]);

  const trend = useMemo(() => {
    return getMonthlyTrend(subscriptions, baseCurrency, 6);
  }, [subscriptions, baseCurrency]);

  const maxTrendValue = Math.max(...trend.map((t) => t.amount), 1);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="space-y-4">
          <div className="h-8 w-48 bg-muted animate-pulse rounded" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1">Your subscription spending at a glance</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Link href="/app/subscriptions" className="w-full sm:w-auto">
            <Button className="gap-2 w-full sm:w-auto">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Subscription</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </Link>
          <Button variant="outline" className="gap-2 w-full sm:w-auto">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="This Month"
          value={formatCurrency(stats.monthlyTotal, baseCurrency)}
          description="Total monthly spend"
          icon={<Wallet className="h-5 w-5 text-primary" />}
        />
        <StatCard
          title="Next 30 Days"
          value={formatCurrency(stats.next30Days, baseCurrency)}
          description="Upcoming renewals"
          icon={<Calendar className="h-5 w-5 text-primary" />}
        />
        <StatCard
          title="Yearly Projection"
          value={formatCurrency(stats.yearlyProjection, baseCurrency)}
          description="Annual cost estimate"
          icon={<TrendingUp className="h-5 w-5 text-primary" />}
        />
        <StatCard
          title="Active"
          value={stats.activeCount.toString()}
          description="Subscriptions"
          icon={<Hash className="h-5 w-5 text-primary" />}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Spending Trend</CardTitle>
            <CardDescription>Monthly spending over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trend.map((item, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.month}</span>
                    <span className="font-medium">{formatCurrency(item.amount, baseCurrency)}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{ width: `${(item.amount / maxTrendValue) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Upcoming Renewals</CardTitle>
            <CardDescription>Subscriptions renewing in the next 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            {renewalsSoon.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No renewals in the next 7 days
              </div>
            ) : (
              <div className="space-y-4">
                {renewalsSoon.slice(0, 5).map((sub) => (
                  <div key={sub.id} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{sub.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDistanceToNow(new Date(sub.nextRenewalAt), { addSuffix: true })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(sub.price, sub.currency)}</p>
                      <p className="text-xs text-muted-foreground">{format(new Date(sub.nextRenewalAt), 'MMM d')}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link href="/app/subscriptions" className="block">
              <Button variant="outline" className="w-full h-full justify-start gap-2">
                <Plus className="h-4 w-4" />
                Add New Subscription
              </Button>
            </Link>
            <Link href="/app/analytics" className="block">
              <Button variant="outline" className="w-full h-full justify-start gap-2">
                <TrendingUp className="h-4 w-4" />
                View Analytics
              </Button>
            </Link>
            <Link href="/app/settings" className="block">
              <Button variant="outline" className="w-full h-full justify-start gap-2">
                <Download className="h-4 w-4" />
                Export Data
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="shadow-sm">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold tracking-tight">{value}</p>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
          <div className="rounded-lg bg-primary/10 p-2">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}
