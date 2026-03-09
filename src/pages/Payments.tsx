import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Clock,
  Download,
  MoreHorizontal,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Landmark,
  Shield,
  CheckCircle2,
  AlertCircle,
  Filter,
} from 'lucide-react';
import { transactions, wallet } from '@/data/mock';

const statusColors = {
  completed: 'bg-green-100 text-green-700',
  processing: 'bg-amber-100 text-amber-700',
  pending: 'bg-blue-100 text-blue-700',
  failed: 'bg-red-100 text-red-700',
};

const typeIcons = {
  income: ArrowDownLeft,
  expense: ArrowUpRight,
  withdrawal: ArrowUpRight,
  deposit: ArrowDownLeft,
};

const typeColors = {
  income: 'text-green-600',
  expense: 'text-red-600',
  withdrawal: 'text-red-600',
  deposit: 'text-green-600',
};

export function Payments() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = transactions.filter(
    (t) =>
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Payment Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Monitor your freelance earnings and manage payouts securely
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Plus className="w-4 h-4" />
                Add Deposit
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Funds</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">Amount</label>
                  <div className="relative mt-2">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input placeholder="0.00" className="pl-10" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Payment Method</label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <Button variant="outline" className="h-20 flex flex-col gap-2">
                      <CreditCard className="w-6 h-6" />
                      <span className="text-xs">Credit Card</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col gap-2">
                      <Landmark className="w-6 h-6" />
                      <span className="text-xs">Bank Transfer</span>
                    </Button>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Proceed to Payment</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <ArrowUpRight className="w-4 h-4" />
            Withdraw Funds
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-slate-200/80 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">Current Balance</p>
                <p className="text-3xl font-bold text-slate-800 mt-1">
                  ${wallet.balance.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 mt-2 text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">+12.5%</span>
                  <span className="text-slate-400 text-sm">vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/80 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">Pending Milestones</p>
                <p className="text-3xl font-bold text-slate-800 mt-1">
                  ${wallet.pendingMilestones.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 mt-2 text-blue-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">3 milestones</span>
                  <span className="text-slate-400 text-sm">active</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/80 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Withdrawn</p>
                <p className="text-3xl font-bold text-slate-800 mt-1">
                  ${wallet.totalWithdrawn.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 mt-2 text-red-600">
                  <TrendingDown className="w-4 h-4" />
                  <span className="text-sm font-medium">-2.1%</span>
                  <span className="text-slate-400 text-sm">this period</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <ArrowUpRight className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div className="flex items-center gap-4">
            <CardTitle className="text-lg font-semibold">Recent Transactions</CardTitle>
            <Badge className="bg-green-100 text-green-700">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse" />
              Live Updates
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                    Transaction ID
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                    Project / Description
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-slate-500">
                    Amount
                  </th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">
                    Status
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => {
                  const Icon = typeIcons[transaction.type];
                  return (
                    <tr
                      key={transaction.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm text-slate-600">#{transaction.id}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-slate-700">
                          {new Date(transaction.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-slate-800">{transaction.description}</p>
                          {transaction.project && (
                            <p className="text-sm text-slate-500">{transaction.project}</p>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Icon className={`w-4 h-4 ${typeColors[transaction.type]}`} />
                          <span
                            className={`font-medium ${
                              transaction.type === 'income' || transaction.type === 'deposit'
                                ? 'text-green-600'
                                : 'text-red-600'
                            }`}
                          >
                            {transaction.type === 'income' || transaction.type === 'deposit'
                              ? '+'
                              : '-'}
                            ${transaction.amount.toLocaleString()}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <Badge className={`${statusColors[transaction.status]} capitalize`}>
                          {transaction.status === 'completed' && (
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                          )}
                          {transaction.status === 'failed' && (
                            <AlertCircle className="w-3 h-3 mr-1" />
                          )}
                          {transaction.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
            <p className="text-sm text-slate-500">
              Showing {filteredTransactions.length} of {transactions.length} transactions
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Footer */}
      <div className="flex items-center justify-center gap-2 text-sm text-slate-500 py-4">
        <Shield className="w-4 h-4" />
        <span>Secured by LancerPay 256-bit SSL Encryption</span>
      </div>
    </div>
  );
}
