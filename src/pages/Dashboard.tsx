import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Briefcase,
  Users,
  Clock,
  CheckCircle2,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { currentUser, missions, earningsData, companyUser } from '@/data/mock';

function getTrendColor(trend: 'up' | 'down' | 'neutral') {
  if (trend === 'up') return 'text-green-600';
  if (trend === 'down') return 'text-red-600';
  return 'text-slate-500';
}

const performanceData = [
  { name: 'Productivity', value: 94, color: '#3b82f6' },
  { name: 'Quality', value: 96, color: '#10b981' },
  { name: 'Communication', value: 88, color: '#f59e0b' },
  { name: 'Timeliness', value: 92, color: '#8b5cf6' },
];

export function Dashboard() {
  const [userRole, setUserRole] = useState<'freelancer' | 'company'>('freelancer');
  const user = userRole === 'freelancer' ? currentUser : companyUser;
  const activeMissions = missions.filter((m) => m.status === 'in_progress');
  const upcomingDeadlines = missions
    .filter((m) => m.status === 'in_progress')
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Role Toggle (for demo) */}
      <div className="flex justify-end">
        <div className="bg-white rounded-lg p-1 border border-slate-200 inline-flex">
          <button
            onClick={() => setUserRole('freelancer')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              userRole === 'freelancer'
                ? 'bg-blue-500 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Freelancer View
          </button>
          <button
            onClick={() => setUserRole('company')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              userRole === 'company'
                ? 'bg-blue-500 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Company View
          </button>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome back, {user.name.split(' ')[0]}
          </h1>
          <p className="text-slate-500 mt-1">
            Here&apos;s what&apos;s happening with your {userRole === 'freelancer' ? 'projects' : 'team'} today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {userRole === 'freelancer' ? (
          <>
            <StatCard
              title="Total Earnings"
              value={`$${currentUser.stats.totalEarnings.toLocaleString()}`}
              change="+12.5%"
              trend="up"
              icon={DollarSign}
              iconBg="bg-blue-100"
              iconColor="text-blue-600"
            />
            <StatCard
              title="Active Missions"
              value={activeMissions.length.toString()}
              change="+2"
              trend="up"
              icon={Briefcase}
              iconBg="bg-green-100"
              iconColor="text-green-600"
            />
            <StatCard
              title="Job Success"
              value={`${currentUser.stats.jobSuccess}%`}
              change="+0.5%"
              trend="up"
              icon={CheckCircle2}
              iconBg="bg-purple-100"
              iconColor="text-purple-600"
            />
            <StatCard
              title="Response Rate"
              value={`${currentUser.stats.responseRate}%`}
              change="Stable"
              trend="neutral"
              icon={Clock}
              iconBg="bg-amber-100"
              iconColor="text-amber-600"
            />
          </>
        ) : (
          <>
            <StatCard
              title="Total Hired"
              value={companyUser.stats.totalHired.toString()}
              change="+12%"
              trend="up"
              icon={Users}
              iconBg="bg-blue-100"
              iconColor="text-blue-600"
            />
            <StatCard
              title="Active Budget"
              value={`$${companyUser.stats.activeBudget.toLocaleString()}`}
              change="-5%"
              trend="down"
              icon={DollarSign}
              iconBg="bg-green-100"
              iconColor="text-green-600"
            />
            <StatCard
              title="Pending Invoices"
              value={`$${companyUser.stats.pendingInvoices.toLocaleString()}`}
              change="+2%"
              trend="up"
              icon={Clock}
              iconBg="bg-amber-100"
              iconColor="text-amber-600"
            />
            <StatCard
              title="Open Positions"
              value={companyUser.stats.openPositions.toString()}
              change="Stable"
              trend="neutral"
              icon={Briefcase}
              iconBg="bg-purple-100"
              iconColor="text-purple-600"
            />
          </>
        )}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Earnings Chart */}
        <Card className="lg:col-span-2 border-slate-200/80 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-800">
                {userRole === 'freelancer' ? 'Earnings Overview' : 'Budget Overview'}
              </CardTitle>
              <p className="text-sm text-slate-500 mt-1">
                {userRole === 'freelancer' ? 'Your earnings over the last 30 days' : 'Budget utilization this month'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-slate-100 text-slate-600">
                Last 30 Days
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    }}
                    formatter={(value: number) => [`$${value}`, 'Amount']}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Performance Score */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-slate-800">
              Performance Score
            </CardTitle>
            <p className="text-sm text-slate-500 mt-1">Your overall performance metrics</p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center py-4">
              <div className="relative w-40 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={performanceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {performanceData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-slate-800">98</span>
                  <span className="text-xs text-slate-500">OUT OF 100</span>
                </div>
              </div>
            </div>
            <div className="space-y-3 mt-4">
              {performanceData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-800">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Missions */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-800">
                Active Missions
              </CardTitle>
              <p className="text-sm text-slate-500 mt-1">
                {activeMissions.length} missions in progress
              </p>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600" asChild>
              <Link to="/missions">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeMissions.slice(0, 3).map((mission) => (
                <div
                  key={mission.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      mission.priority === 'high'
                        ? 'bg-red-100 text-red-600'
                        : mission.priority === 'medium'
                        ? 'bg-amber-100 text-amber-600'
                        : 'bg-green-100 text-green-600'
                    }`}
                  >
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-slate-800 truncate">{mission.title}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">
                      Due {new Date(mission.deadline).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-slate-800">
                      {mission.progress}%
                    </span>
                    <Progress value={mission.progress} className="w-20 h-1.5 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg font-semibold text-slate-800">
                Upcoming Deadlines
              </CardTitle>
              <p className="text-sm text-slate-500 mt-1">Don&apos;t miss these important dates</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingDeadlines.map((mission) => {
                const daysLeft = Math.ceil(
                  (new Date(mission.deadline).getTime() - new Date().getTime()) /
                    (1000 * 60 * 60 * 24)
                );
                return (
                  <div
                    key={mission.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-xl bg-blue-100 flex flex-col items-center justify-center text-blue-600">
                      <span className="text-xs font-medium uppercase">
                        {new Date(mission.deadline).toLocaleDateString('en-US', {
                          month: 'short',
                        })}
                      </span>
                      <span className="text-xl font-bold">
                        {new Date(mission.deadline).getDate()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-slate-800 truncate">{mission.title}</h4>
                      <p className="text-sm text-slate-500 mt-0.5">
                        {userRole === 'freelancer' ? mission.client?.companyName : 'Internal Team'}
                      </p>
                    </div>
                    <Badge
                      variant={daysLeft <= 3 ? 'destructive' : 'secondary'}
                      className={
                        daysLeft <= 3
                          ? 'bg-red-100 text-red-700 hover:bg-red-100'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-100'
                      }
                    >
                      {daysLeft === 0
                        ? 'Today'
                        : daysLeft === 1
                        ? 'Tomorrow'
                        : `${daysLeft} days`}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
}

function StatCard({ title, value, change, trend, icon: Icon, iconBg, iconColor }: StatCardProps) {
  return (
    <Card className="border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className={['w-12 h-12 rounded-xl flex items-center justify-center', iconBg].join(' ')}>
            <Icon className={['w-6 h-6', iconColor].join(' ')} />
          </div>
          <div className={['flex items-center gap-1 text-sm font-medium', getTrendColor(trend)].join(' ')}>
            {trend === 'up' && <TrendingUp className="w-4 h-4" />}
            {trend === 'down' && <TrendingDown className="w-4 h-4" />}
            {change}
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
