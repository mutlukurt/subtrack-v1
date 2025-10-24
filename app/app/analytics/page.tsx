'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { useStore } from '@/lib/store';
import {
  getCategoryBreakdown,
  getMonthlyTrend,
  calculateYearlyProjection,
  formatCurrency,
} from '@/lib/calculations';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

const CHART_COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export default function AnalyticsPage() {
  const { subscriptions, settings, isLoading } = useStore();
  const [pausedCount, setPausedCount] = useState(0);

  const baseCurrency = settings?.currency || 'TRY';

  const categoryData = useMemo(() => {
    const breakdown = getCategoryBreakdown(subscriptions, baseCurrency);
    return Object.entries(breakdown)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [subscriptions, baseCurrency]);

  const trendData = useMemo(() => {
    return getMonthlyTrend(subscriptions, baseCurrency, 12);
  }, [subscriptions, baseCurrency]);

  const yearlyProjection = useMemo(() => {
    return calculateYearlyProjection(subscriptions, baseCurrency);
  }, [subscriptions, baseCurrency]);

  const activeSubscriptions = useMemo(() => {
    return subscriptions.filter((s) => s.status === 'active');
  }, [subscriptions]);

  const whatIfSavings = useMemo(() => {
    const expensiveSubs = activeSubscriptions
      .sort((a, b) => b.price - a.price)
      .slice(0, pausedCount);

    const savings = expensiveSubs.reduce((total, sub) => {
      const yearlyAmount = sub.cycle === 'annual' ? sub.price : sub.price * 12;
      return total + yearlyAmount;
    }, 0);

    return savings;
  }, [activeSubscriptions, pausedCount]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="space-y-4">
          <div className="h-8 w-48 bg-muted animate-pulse rounded" />
          <div className="grid lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-96 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">Insights into your subscription spending</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Monthly Spending Trend</CardTitle>
            <CardDescription>Your subscription costs over the past 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => formatCurrency(value, baseCurrency)}
                  />
                  <Bar dataKey="amount" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
            <CardDescription>Distribution of your subscription costs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => formatCurrency(value, baseCurrency)}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle>What-If Savings Calculator</CardTitle>
            <CardDescription>
              See how much you could save by pausing or canceling subscriptions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Pause {pausedCount} most expensive subscriptions</p>
                  <p className="text-sm text-muted-foreground">
                    Adjust the slider to see potential savings
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-accent">
                    {formatCurrency(whatIfSavings, baseCurrency)}
                  </p>
                  <p className="text-sm text-muted-foreground">Yearly savings</p>
                </div>
              </div>

              <Slider
                value={[pausedCount]}
                onValueChange={(value) => setPausedCount(value[0])}
                max={Math.min(activeSubscriptions.length, 10)}
                step={1}
                className="w-full"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Current Projection</p>
                <p className="text-3xl font-bold">{formatCurrency(yearlyProjection, baseCurrency)}</p>
                <p className="text-sm text-muted-foreground mt-1">Per year</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">With Savings</p>
                <p className="text-3xl font-bold text-accent">
                  {formatCurrency(yearlyProjection - whatIfSavings, baseCurrency)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Save {((whatIfSavings / yearlyProjection) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
