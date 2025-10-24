'use client';

import { useState, useMemo } from 'react';
import { Plus, Search, MoreVertical, Pencil, Trash2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useStore } from '@/lib/store';
import { db } from '@/lib/db';
import { formatCurrency, calculateSavingsInsight } from '@/lib/calculations';
import { format } from 'date-fns';
import type { Subscription } from '@/lib/types';
import { SubscriptionDialog } from '@/components/subscription-dialog';
import { toast } from 'sonner';

export default function SubscriptionsPage() {
  const { subscriptions, settings, deleteSubscription } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<Subscription | undefined>();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const baseCurrency = settings?.currency || 'TRY';

  const categories = useMemo(() => {
    const cats = new Set(subscriptions.map((s) => s.category));
    return Array.from(cats).sort();
  }, [subscriptions]);

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((sub) => {
      const matchesSearch =
        search === '' ||
        sub.name.toLowerCase().includes(search.toLowerCase()) ||
        sub.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || sub.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [subscriptions, search, statusFilter, categoryFilter]);

  const handleEdit = (sub: Subscription) => {
    setEditingSub(sub);
    setDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deletingId) return;

    try {
      await db.subscriptions.delete(deletingId);
      deleteSubscription(deletingId);
      toast.success('Subscription deleted');
    } catch (error) {
      toast.error('Failed to delete subscription');
    } finally {
      setDeletingId(null);
    }
  };

  const handleAddNew = () => {
    setEditingSub(undefined);
    setDialogOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Subscriptions</h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1">Manage all your recurring expenses</p>
        </div>
        <Button onClick={handleAddNew} className="gap-2 w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          <span>Add Subscription</span>
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search subscriptions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="canceled">Canceled</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {filteredSubscriptions.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No subscriptions found</p>
          <Button onClick={handleAddNew} variant="outline" className="mt-4 gap-2">
            <Plus className="h-4 w-4" />
            Add Your First Subscription
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredSubscriptions.map((sub) => (
            <SubscriptionCard
              key={sub.id}
              subscription={sub}
              baseCurrency={baseCurrency}
              onEdit={() => handleEdit(sub)}
              onDelete={() => setDeletingId(sub.id)}
            />
          ))}
        </div>
      )}

      <SubscriptionDialog open={dialogOpen} onOpenChange={setDialogOpen} subscription={editingSub} />

      <AlertDialog open={deletingId !== null} onOpenChange={(open) => !open && setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Subscription</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this subscription? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function SubscriptionCard({
  subscription,
  baseCurrency,
  onEdit,
  onDelete,
}: {
  subscription: Subscription;
  baseCurrency: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const savings = calculateSavingsInsight(subscription);
  const isRenewingSoon = new Date(subscription.nextRenewalAt).getTime() - Date.now() < 7 * 24 * 60 * 60 * 1000;

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
        <div className="flex-1 space-y-3 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h3 className="font-semibold text-base md:text-lg">{subscription.name}</h3>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={subscription.status === 'active' ? 'default' : 'secondary'}>
                {subscription.status}
              </Badge>
              <Badge variant="outline">{subscription.category}</Badge>
              {isRenewingSoon && subscription.status === 'active' && (
                <Badge variant="destructive" className="gap-1 text-xs">
                  <AlertCircle className="h-3 w-3" />
                  Renewing Soon
                </Badge>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Price</p>
              <p className="font-medium">
                {formatCurrency(subscription.price, subscription.currency)}
                <span className="text-muted-foreground ml-1">/ {subscription.cycle}</span>
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Next Renewal</p>
              <p className="font-medium">{format(new Date(subscription.nextRenewalAt), 'MMM d, yyyy')}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Payment Method</p>
              <p className="font-medium">{subscription.paymentMethod}</p>
            </div>
          </div>

          {savings && (
            <div className="flex items-center gap-2 text-sm text-accent font-medium">
              <AlertCircle className="h-4 w-4" />
              Save {formatCurrency(savings.savings, subscription.currency)} by switching to annual
            </div>
          )}

          {subscription.notes && (
            <p className="text-sm text-muted-foreground border-l-2 border-muted pl-3">{subscription.notes}</p>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onEdit} className="gap-2">
              <Pencil className="h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onDelete} className="gap-2 text-destructive">
              <Trash2 className="h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Card>
  );
}
