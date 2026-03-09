import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Trash2,
  DollarSign,
  MessageSquare,
  Briefcase,
  FileText,
  AlertCircle,
  Settings,
  Filter,
  ChevronRight,
} from 'lucide-react';
import { notifications as mockNotifications } from '@/data/mock';

// Extended mock notifications for a richer demo
const allNotifications = [
  ...mockNotifications,
  {
    id: '4',
    type: 'contract',
    title: 'Contract Signed',
    message: 'TechNova Solutions has signed the Dashboard Frontend Development contract.',
    read: true,
    createdAt: '2023-10-21T14:30:00Z',
    link: '/contracts',
  },
  {
    id: '5',
    type: 'mission',
    title: 'Proposal Accepted',
    message: 'Your proposal for "E-commerce Platform Backend" has been accepted!',
    read: true,
    createdAt: '2023-10-20T09:00:00Z',
    link: '/missions',
  },
  {
    id: '6',
    type: 'payment',
    title: 'Milestone Funded',
    message: 'Client has funded the next milestone of $4,000 for your project.',
    read: false,
    createdAt: '2023-10-19T16:45:00Z',
    link: '/payments',
  },
  {
    id: '7',
    type: 'system',
    title: 'Profile Views Increased',
    message: 'Your profile received 45% more views this week. Keep up the great work!',
    read: true,
    createdAt: '2023-10-18T11:20:00Z',
    link: '/analytics',
  },
  {
    id: '8',
    type: 'message',
    title: 'New Message from Sarah Chen',
    message: 'Regarding the UI components review...',
    read: false,
    createdAt: '2023-10-17T08:15:00Z',
    link: '/messages',
  },
  {
    id: '9',
    type: 'mission',
    title: 'Deadline Reminder',
    message: 'Dashboard Frontend Development deadline is in 3 days.',
    read: true,
    createdAt: '2023-10-16T10:00:00Z',
    link: '/missions',
  },
  {
    id: '10',
    type: 'system',
    title: 'New Feature Available',
    message: 'AI-powered proposal suggestions are now available. Try them out!',
    read: true,
    createdAt: '2023-10-15T14:00:00Z',
    link: '/ai',
  },
];

type NotificationType = 'all' | 'payment' | 'mission' | 'message' | 'contract' | 'system';

export function Notifications() {
  const [activeTab, setActiveTab] = useState<NotificationType>('all');
  const [notificationList, setNotificationList] = useState(allNotifications);

  const unreadCount = notificationList.filter((n) => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'payment':
        return <DollarSign className="w-5 h-5" />;
      case 'mission':
        return <Briefcase className="w-5 h-5" />;
      case 'message':
        return <MessageSquare className="w-5 h-5" />;
      case 'contract':
        return <FileText className="w-5 h-5" />;
      case 'system':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'payment':
        return 'bg-green-100 text-green-600';
      case 'mission':
        return 'bg-blue-100 text-blue-600';
      case 'message':
        return 'bg-purple-100 text-purple-600';
      case 'contract':
        return 'bg-amber-100 text-amber-600';
      case 'system':
        return 'bg-slate-100 text-slate-600';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const markAsRead = (id: string) => {
    setNotificationList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotificationList((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotificationList((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotificationList([]);
  };

  const filteredNotifications =
    activeTab === 'all'
      ? notificationList
      : notificationList.filter((n) => n.type === activeTab);

  const tabCounts = {
    all: notificationList.length,
    payment: notificationList.filter((n) => n.type === 'payment').length,
    mission: notificationList.filter((n) => n.type === 'mission').length,
    message: notificationList.filter((n) => n.type === 'message').length,
    contract: notificationList.filter((n) => n.type === 'contract').length,
    system: notificationList.filter((n) => n.type === 'system').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Notifications</h1>
          <p className="text-slate-500 mt-1">
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`
              : 'All caught up!'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2" asChild>
            <Link to="/settings">
              <Settings className="w-4 h-4" />
              Notification Settings
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', count: tabCounts.all, icon: Bell, color: 'bg-slate-100 text-slate-600' },
          { label: 'Payments', count: tabCounts.payment, icon: DollarSign, color: 'bg-green-100 text-green-600' },
          { label: 'Missions', count: tabCounts.mission, icon: Briefcase, color: 'bg-blue-100 text-blue-600' },
          { label: 'Messages', count: tabCounts.message, icon: MessageSquare, color: 'bg-purple-100 text-purple-600' },
          { label: 'Contracts', count: tabCounts.contract, icon: FileText, color: 'bg-amber-100 text-amber-600' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-slate-200/80 shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{stat.count}</p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as NotificationType)}>
          <TabsList className="bg-white border border-slate-200 p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
              All
            </TabsTrigger>
            <TabsTrigger value="payment" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
              Payments
            </TabsTrigger>
            <TabsTrigger value="mission" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
              Missions
            </TabsTrigger>
            <TabsTrigger value="message" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
              Messages
            </TabsTrigger>
            <TabsTrigger value="contract" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
              Contracts
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" className="gap-2" onClick={markAllAsRead}>
              <CheckCheck className="w-4 h-4" />
              Mark all read
            </Button>
          )}
          {notificationList.length > 0 && (
            <Button variant="outline" size="sm" className="gap-2 text-red-600 hover:text-red-700" onClick={clearAllNotifications}>
              <Trash2 className="w-4 h-4" />
              Clear all
            </Button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardContent className="p-0">
          {filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <BellOff className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800">No notifications</h3>
              <p className="text-slate-500 mt-1">
                {activeTab === 'all'
                  ? "You're all caught up! Check back later."
                  : `No ${activeTab} notifications at the moment.`}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start gap-4 p-4 hover:bg-slate-50 transition-colors ${
                    !notification.read ? 'bg-blue-50/30' : ''
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${getNotificationColor(notification.type)}`}>
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-medium ${!notification.read ? 'text-slate-900' : 'text-slate-700'}`}>
                            {notification.title}
                          </h4>
                          {!notification.read && (
                            <span className="w-2 h-2 rounded-full bg-blue-600" />
                          )}
                        </div>
                        <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {formatTimeAgo(notification.createdAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {!notification.read && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-400 hover:text-blue-600"
                            onClick={() => markAsRead(notification.id)}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-slate-400 hover:text-red-600"
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        {notification.link && (
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600" asChild>
                            <Link to={notification.link}>
                              <ChevronRight className="w-4 h-4" />
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notification Preferences Card */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50">
            <div>
              <p className="font-medium text-slate-800">Customize your notification preferences</p>
              <p className="text-sm text-slate-500 mt-1">
                Choose which notifications you want to receive via email or push
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/settings" className="gap-2">
                <Settings className="w-4 h-4" />
                Go to Settings
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
