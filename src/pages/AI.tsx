import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Brain,
  TrendingUp,
  TrendingDown,
  Clock,
  MessageSquare,
  Target,
  Zap,
  Shield,
  Sparkles,
  ChevronRight,
  Lightbulb,
  Calendar,
  AlertCircle,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { behavioralAnalysis, currentUser } from '@/data/mock';

function getTrendColor(trend: 'up' | 'down' | 'stable') {
  if (trend === 'up') return 'text-green-600';
  if (trend === 'down') return 'text-red-600';
  return 'text-slate-500';
}

const behavioralData = [
  { subject: 'Regularity', A: behavioralAnalysis.regularity, fullMark: 100 },
  { subject: 'Time Management', A: behavioralAnalysis.timeManagement, fullMark: 100 },
  { subject: 'Communication', A: behavioralAnalysis.communication, fullMark: 100 },
  { subject: 'Reliability', A: behavioralAnalysis.reliability, fullMark: 100 },
  { subject: 'Engagement', A: behavioralAnalysis.engagement, fullMark: 100 },
  { subject: 'Deadline Adherence', A: behavioralAnalysis.deadlineAdherence, fullMark: 100 },
];

const stressData = [
  { day: 'Mon', level: 20 },
  { day: 'Tue', level: 25 },
  { day: 'Wed', level: 30 },
  { day: 'Thu', level: 22 },
  { day: 'Fri', level: 28 },
  { day: 'Sat', level: 15 },
  { day: 'Sun', level: 12 },
];

const insights = [
  {
    id: '1',
    type: 'positive',
    title: 'Excellent Communication Pattern',
    description:
      'Your response time is in the top 5% of freelancers. Clients appreciate your quick replies.',
    icon: MessageSquare,
    action: 'Maintain this pace',
  },
  {
    id: '2',
    type: 'improvement',
    title: 'Work-Life Balance Alert',
    description:
      'AI detected increased activity during non-work hours. Consider setting clearer boundaries.',
    icon: Clock,
    action: 'Set availability hours',
  },
  {
    id: '3',
    type: 'positive',
    title: 'Consistent Delivery Rate',
    description:
      "You've maintained a 96% on-time delivery rate over the past 6 months. Great job!",
    icon: Target,
    action: 'View detailed report',
  },
  {
    id: '4',
    type: 'suggestion',
    title: 'Skill Development Opportunity',
    description:
      'Based on market trends, learning Rust could increase your project invitations by 40%.',
    icon: Lightbulb,
    action: 'Explore courses',
  },
];

export function AI() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-800">AI Behavioral Analysis</h1>
            <Badge className="bg-purple-100 text-purple-700">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
          </div>
          <p className="text-slate-500 mt-1">
            Advanced psychometric insights powered by machine learning
          </p>
        </div>
      </div>

      {/* AI Status Banner */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
              <Brain className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">AI Performance Score</h3>
              <p className="text-white/80 mt-1">
                Based on {currentUser.stats.totalProjects} completed projects and behavioral patterns
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-5xl font-bold">94</p>
            <p className="text-white/80">/ 100</p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/20">
          <div>
            <p className="text-white/60 text-sm">Pattern Confidence</p>
            <p className="text-2xl font-semibold">98.5%</p>
          </div>
          <div>
            <p className="text-white/60 text-sm">Data Points</p>
            <p className="text-2xl font-semibold">12,847</p>
          </div>
          <div>
            <p className="text-white/60 text-sm">Analysis Period</p>
            <p className="text-2xl font-semibold">6 Months</p>
          </div>
          <div>
            <p className="text-white/60 text-sm">Predictions</p>
            <p className="text-2xl font-semibold">92% Accurate</p>
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-white border border-slate-200">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="behavioral">Behavioral Patterns</TabsTrigger>
          <TabsTrigger value="wellness">Wellness & Stress</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <BehavioralMetricCard
              title="Work Regularity"
              value={behavioralAnalysis.regularity}
              trend="up"
              change="+3%"
              description="Consistent work schedule"
              icon={Calendar}
            />
            <BehavioralMetricCard
              title="Time Management"
              value={behavioralAnalysis.timeManagement}
              trend="up"
              change="+5%"
              description="Efficient task allocation"
              icon={Clock}
            />
            <BehavioralMetricCard
              title="Communication"
              value={behavioralAnalysis.communication}
              trend="stable"
              change="0%"
              description="Client interaction quality"
              icon={MessageSquare}
            />
          </div>

          {/* Behavioral Radar & Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-slate-200/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  Behavioral Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={behavioralData}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                      <Radar
                        name="Your Profile"
                        dataKey="A"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fill="#3b82f6"
                        fillOpacity={0.3}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200/80 shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <CardTitle className="text-lg font-semibold">AI Insights</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {insights.map((insight) => (
                    <div
                      key={insight.id}
                      className={`p-4 rounded-xl border ${
                        insight.type === 'positive'
                          ? 'bg-green-50 border-green-200'
                          : insight.type === 'improvement'
                          ? 'bg-amber-50 border-amber-200'
                          : 'bg-blue-50 border-blue-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            insight.type === 'positive'
                              ? 'bg-green-100 text-green-600'
                              : insight.type === 'improvement'
                              ? 'bg-amber-100 text-amber-600'
                              : 'bg-blue-100 text-blue-600'
                          }`}
                        >
                          <insight.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-slate-800">{insight.title}</h4>
                          <p className="text-sm text-slate-600 mt-1">{insight.description}</p>
                          <Button
                            variant="link"
                            className="h-auto p-0 mt-2 text-blue-600 hover:text-blue-700 text-sm"
                          >
                            {insight.action}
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
        </TabsContent>

        <TabsContent value="behavioral" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-slate-200/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Detailed Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(behavioralAnalysis).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <span className="text-sm font-bold text-slate-800">{value}%</span>
                      </div>
                      <Progress value={value} className="h-2" />
                      <p className="text-xs text-slate-500 mt-1">
                        {value >= 90
                          ? 'Excellent'
                          : value >= 80
                          ? 'Good'
                          : value >= 70
                          ? 'Average'
                          : 'Needs Improvement'}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Pattern Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                      <h4 className="font-medium text-slate-800">Client Satisfaction Pattern</h4>
                    </div>
                    <p className="text-sm text-slate-600">
                      Your clients consistently rate your communication highly. The AI detected a
                      95% positive sentiment in client feedback over the last 3 months.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="w-5 h-5 text-green-600" />
                      <h4 className="font-medium text-slate-800">Deadline Performance</h4>
                    </div>
                    <p className="text-sm text-slate-600">
                      You meet 94% of deadlines with an average of 2 days to spare. This is 23%
                      better than the platform average.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <Zap className="w-5 h-5 text-amber-600" />
                      <h4 className="font-medium text-slate-800">Productivity Peaks</h4>
                    </div>
                    <p className="text-sm text-slate-600">
                      AI analysis shows your peak productivity hours are between 9 AM - 12 PM and
                      2 PM - 5 PM. Consider scheduling complex tasks during these windows.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="wellness" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-slate-200/80 shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                  <CardTitle className="text-lg font-semibold">Stress Level Tracking</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stressData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#64748b', fontSize: 12 }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#64748b', fontSize: 12 }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                        }}
                      />
                      <Bar
                        dataKey="level"
                        fill="#f59e0b"
                        radius={[4, 4, 0, 0]}
                        name="Stress Level"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 p-4 bg-amber-50 rounded-xl">
                  <div className="flex items-center gap-2 text-amber-700">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-medium">Wellness Alert</span>
                  </div>
                  <p className="text-sm text-amber-600 mt-1">
                    Slightly elevated stress detected on Wednesday. Consider taking short breaks
                    between tasks.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Wellness Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800">Healthy Work Rhythm</h4>
                      <p className="text-sm text-slate-600 mt-1">
                        Your work breaks are well-distributed. Keep maintaining the 52/17 work-break
                        ratio.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800">Sleep Pattern</h4>
                      <p className="text-sm text-slate-600 mt-1">
                        AI detected consistent sleep schedule. This positively impacts your
                        productivity.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-xl">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                      <Shield className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800">Burnout Risk</h4>
                      <p className="text-sm text-slate-600 mt-1">
                        Current risk level: Low (12%). Your work-life balance is healthy.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface BehavioralMetricCardProps {
  title: string;
  value: number;
  trend: 'up' | 'down' | 'stable';
  change: string;
  description: string;
  icon: LucideIcon;
}

function BehavioralMetricCard({
  title,
  value,
  trend,
  change,
  description,
  icon: Icon,
}: BehavioralMetricCardProps) {
  return (
    <Card className="border-slate-200/80 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
          <div className={['flex items-center gap-1 text-sm font-medium', getTrendColor(trend)].join(' ')}>
            {trend === 'up' && <TrendingUp className="w-4 h-4" />}
            {trend === 'down' && <TrendingDown className="w-4 h-4" />}
            {change}
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-slate-500">{title}</p>
          <p className="text-3xl font-bold text-slate-800 mt-1">{value}%</p>
          <p className="text-sm text-slate-500 mt-1">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
