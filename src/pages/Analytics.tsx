import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  RefreshCw,
  Download,
  TrendingUp,
  Clock,
  Target,
  Zap,
  Award,
  Star,
  ChevronRight,
  Brain,
  CheckCircle2,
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
} from 'recharts';
import {
  performanceMetrics,
  workQualityData,
  aiRecommendations,
  recentProjects,
  peerBenchmarking,
} from '@/data/mock';

function getTrendColor(trend: 'up' | 'down' | 'neutral') {
  if (trend === 'up') return 'text-green-600';
  if (trend === 'down') return 'text-red-600';
  return 'text-amber-600';
}

const timeRanges = ['7 Days', '30 Days', '90 Days', 'All Time'];

export function Analytics() {
  const [selectedRange, setSelectedRange] = useState('7 Days');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Performance Insights</h1>
          <p className="text-slate-500 mt-1">
            Real-time AI-driven analysis of your freelance career health
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">Last updated: 2 mins ago</span>
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh Data
          </Button>
          <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Earnings"
          value="$24,850.00"
          change="+14.2%"
          trend="up"
          subtitle="vs last month"
          icon={TrendingUp}
        />
        <MetricCard
          title="Profile Visibility"
          value="12.4k"
          change="+8.1%"
          trend="up"
          subtitle="search appearances"
          icon={Target}
        />
        <MetricCard
          title="Success Rate"
          value="99.2%"
          change="Top 1%"
          trend="up"
          subtitle="of developers"
          icon={Award}
        />
        <MetricCard
          title="Active Bids"
          value="7"
          change="2 Pending"
          trend="neutral"
          subtitle="responses expected"
          icon={Zap}
          alert
        />
      </div>

      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-slate-200">
          {timeRanges.map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                selectedRange === range
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-slate-600">Current Period</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-300" />
            <span className="text-slate-400">Previous Period</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Work Quality Score */}
        <Card className="lg:col-span-2 border-slate-200/80 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg font-semibold">Work Quality Score</CardTitle>
              <p className="text-sm text-slate-500 mt-1">
                Based on project reviews and automated code analysis
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-slate-800">
                {performanceMetrics.workQualityScore}
                <span className="text-lg text-slate-400">/100</span>
              </p>
              <p className="text-sm text-green-600 flex items-center justify-end gap-1">
                <TrendingUp className="w-3 h-3" />
                +2.4 pts
              </p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={workQualityData}>
                  <defs>
                    <linearGradient id="qualityGradient" x1="0" y1="0" x2="0" y2="1">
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
                    domain={[80, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#qualityGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-lg font-semibold">AI Recommendations</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiRecommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        rec.priority === 'high'
                          ? 'bg-red-100 text-red-600'
                          : rec.priority === 'medium'
                          ? 'bg-amber-100 text-amber-600'
                          : 'bg-blue-100 text-blue-600'
                      }`}
                    >
                      <Target className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-800">{rec.title}</h4>
                      <p className="text-sm text-slate-500 mt-1">{rec.description}</p>
                      <Button
                        variant="link"
                        className="h-auto p-0 mt-2 text-blue-600 hover:text-blue-700 text-sm"
                      >
                        {rec.actionText}
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reliability Index */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <CardTitle className="text-lg font-semibold">Reliability Index</CardTitle>
            </div>
            <p className="text-sm text-slate-500">Milestones met on time</p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center py-4">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#e2e8f0"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#10b981"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${performanceMetrics.reliabilityIndex * 3.52} 352`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-slate-800">
                    {performanceMetrics.reliabilityIndex}%
                  </span>
                  <span className="text-xs text-slate-500 uppercase tracking-wide">
                    Excellent
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-3 mt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Total Milestones</span>
                <span className="font-medium text-slate-800">42</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Late Deliveries</span>
                <span className="font-medium text-slate-800">0</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Response Time */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-lg font-semibold">Response Time</CardTitle>
            </div>
            <p className="text-sm text-slate-500">Average time to first reply</p>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <p className="text-5xl font-bold text-slate-800">
                {performanceMetrics.responseTime}
                <span className="text-2xl text-slate-400 ml-1">min</span>
              </p>
              <Badge className="mt-4 bg-blue-100 text-blue-700">Ultra Responsive</Badge>
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-500">Target: &lt; 2h</span>
                <span className="text-slate-500">Rank: #12</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Peer Benchmarking */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">Peer Benchmarking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {Object.entries(peerBenchmarking).map(([key, data]) => (
                <div key={key}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <Badge className="bg-blue-100 text-blue-700">{data.percentile}</Badge>
                  </div>
                  <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="absolute h-full bg-blue-500 rounded-full"
                      style={{ width: `${data.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Impact Summary */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-lg font-semibold">Recent Impact Summary</CardTitle>
          <Button variant="ghost" size="sm" className="text-blue-600">
            View All Projects
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">
                    Project Name
                  </th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">
                    Status
                  </th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">
                    Quality Impact
                  </th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">
                    Feedback Score
                  </th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">
                    Reliability
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((project) => (
                  <tr
                    key={project.name}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-slate-800">{project.name}</p>
                        <p className="text-sm text-slate-500">{project.contract}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Badge
                        className={
                          project.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }
                      >
                        {project.status === 'completed' ? 'Completed' : 'In Progress'}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`font-medium ${
                          project.qualityImpact.startsWith('+')
                            ? 'text-green-600'
                            : project.qualityImpact === 'Neutral'
                            ? 'text-slate-500'
                            : 'text-red-600'
                        }`}
                      >
                        {project.qualityImpact}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      {project.feedbackScore > 0 ? (
                        <div className="flex items-center justify-center gap-0.5">
                          {Array.from({ length: project.feedbackScore }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      ) : (
                        <span className="text-sm text-slate-400">Pending closure</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-sm text-slate-600">{project.reliability}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  subtitle: string;
  icon: LucideIcon;
  alert?: boolean;
}

function MetricCard({ title, value, change, trend, subtitle, icon: Icon, alert }: MetricCardProps) {
  return (
    <Card className="border-slate-200/80 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-slate-600" />
          </div>
          {alert && (
            <Badge className="bg-amber-100 text-amber-700">
              2 Pending
            </Badge>
          )}
        </div>
        <div className="mt-4">
          <p className="text-sm text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={['text-sm font-medium', getTrendColor(trend)].join(' ')}>
              {trend === 'up' && <TrendingUp className="w-3 h-3 inline mr-1" />}
              {change}
            </span>
            <span className="text-sm text-slate-400">{subtitle}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
