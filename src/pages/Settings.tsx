import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Globe,
  Palette,
  Key,
  Smartphone,
  Mail,
  Camera,
  Check,
  AlertTriangle,
  Building2,
  Briefcase,
} from 'lucide-react';
import { currentUser, companyUser } from '@/data/mock';

export function Settings() {
  const [activeTab, setActiveTab] = useState('account');
  const [userRole] = useState<'freelancer' | 'company'>('freelancer');
  const user = userRole === 'freelancer' ? currentUser : companyUser;

  // Notification settings state
  const [notifications, setNotifications] = useState({
    emailNewMissions: true,
    emailMessages: true,
    emailPayments: true,
    emailMarketing: false,
    pushNewMissions: true,
    pushMessages: true,
    pushPayments: true,
    pushDeadlines: true,
  });

  // Privacy settings state
  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    showEarnings: false,
    showAvailability: true,
    allowDirectMessages: true,
    showOnlineStatus: true,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account preferences and configurations</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white border border-slate-200 p-1 flex-wrap h-auto">
          <TabsTrigger value="account" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 gap-2">
            <User className="w-4 h-4" />
            Account
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 gap-2">
            <Bell className="w-4 h-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="privacy" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 gap-2">
            <Shield className="w-4 h-4" />
            Privacy
          </TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 gap-2">
            <CreditCard className="w-4 h-4" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 gap-2">
            <Key className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* Account Settings */}
        <TabsContent value="account" className="space-y-6">
          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Profile Information
              </CardTitle>
              <CardDescription>Update your personal details and profile picture</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar Section */}
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-blue-100 text-blue-600 text-2xl font-bold">
                      {user.name.split(' ').map((n) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">{user.name}</h3>
                  <p className="text-sm text-slate-500">{user.email}</p>
                  <Badge className="mt-2 bg-green-100 text-green-700">
                    <Check className="w-3 h-3 mr-1" />
                    Verified Account
                  </Badge>
                </div>
              </div>

              <Separator />

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" defaultValue={user.name} className="bg-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue={user.email} className="bg-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Professional Title</Label>
                  <Input 
                    id="title" 
                    defaultValue={userRole === 'freelancer' ? (user as typeof currentUser).title : 'Company Admin'} 
                    className="bg-white" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" defaultValue={user.location || 'Not specified'} className="bg-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input id="timezone" defaultValue={user.timezone || 'UTC'} className="bg-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="bg-white" />
                </div>
              </div>

              {userRole === 'company' && (
                <>
                  <Separator />
                  <div className="space-y-4">
                    <h4 className="font-medium text-slate-800 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-600" />
                      Company Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="companyName">Company Name</Label>
                        <Input id="companyName" defaultValue={(user as typeof companyUser).companyName} className="bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="industry">Industry</Label>
                        <Input id="industry" defaultValue={(user as typeof companyUser).industry} className="bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="size">Company Size</Label>
                        <Input id="size" defaultValue={(user as typeof companyUser).size} className="bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="website">Website</Label>
                        <Input id="website" defaultValue={(user as typeof companyUser).website} className="bg-white" />
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-600" />
                Preferences
              </CardTitle>
              <CardDescription>Customize your experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Input id="language" defaultValue="English (US)" className="bg-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Input id="currency" defaultValue="USD ($)" className="bg-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-600" />
                Email Notifications
              </CardTitle>
              <CardDescription>Choose what emails you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { key: 'emailNewMissions', label: 'New missions matching your skills', description: 'Get notified when relevant missions are posted' },
                { key: 'emailMessages', label: 'New messages', description: 'Receive email when you get a new message' },
                { key: 'emailPayments', label: 'Payment updates', description: 'Get notified about payments and withdrawals' },
                { key: 'emailMarketing', label: 'Marketing & tips', description: 'Receive tips and promotional content' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div>
                    <p className="font-medium text-slate-800">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                  <Switch
                    checked={notifications[item.key as keyof typeof notifications]}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, [item.key]: checked })}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-blue-600" />
                Push Notifications
              </CardTitle>
              <CardDescription>Manage your mobile and browser notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { key: 'pushNewMissions', label: 'New missions', description: 'Instant alerts for new opportunities' },
                { key: 'pushMessages', label: 'Messages', description: 'Get notified when someone messages you' },
                { key: 'pushPayments', label: 'Payment alerts', description: 'Instant payment notifications' },
                { key: 'pushDeadlines', label: 'Deadline reminders', description: 'Reminders for upcoming deadlines' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div>
                    <p className="font-medium text-slate-800">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                  <Switch
                    checked={notifications[item.key as keyof typeof notifications]}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, [item.key]: checked })}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Settings */}
        <TabsContent value="privacy" className="space-y-6">
          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Profile Privacy
              </CardTitle>
              <CardDescription>Control who can see your information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { key: 'profileVisible', label: 'Public profile', description: 'Allow your profile to be visible to everyone' },
                { key: 'showEarnings', label: 'Show earnings', description: 'Display your total earnings on your profile' },
                { key: 'showAvailability', label: 'Show availability', description: 'Let clients see your current availability' },
                { key: 'allowDirectMessages', label: 'Allow direct messages', description: 'Let anyone send you messages' },
                { key: 'showOnlineStatus', label: 'Show online status', description: 'Display when you are online' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div>
                    <p className="font-medium text-slate-800">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                  <Switch
                    checked={privacy[item.key as keyof typeof privacy]}
                    onCheckedChange={(checked) => setPrivacy({ ...privacy, [item.key]: checked })}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 shadow-sm border-red-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2 text-red-600">
                <AlertTriangle className="w-5 h-5" />
                Danger Zone
              </CardTitle>
              <CardDescription>Irreversible actions for your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-red-50">
                <div>
                  <p className="font-medium text-red-800">Delete Account</p>
                  <p className="text-sm text-red-600">Permanently delete your account and all data</p>
                </div>
                <Button variant="destructive">Delete Account</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing Settings */}
        <TabsContent value="billing" className="space-y-6">
          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                Payment Methods
              </CardTitle>
              <CardDescription>Manage your payment methods for withdrawals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                    VISA
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">Visa ending in 4221</p>
                    <p className="text-sm text-slate-500">Expires 12/2025</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">Primary</Badge>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gradient-to-r from-orange-500 to-orange-400 rounded flex items-center justify-center text-white text-xs font-bold">
                    MC
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">Mastercard ending in 8832</p>
                    <p className="text-sm text-slate-500">Expires 09/2024</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Set Primary</Button>
              </div>

              <Button variant="outline" className="w-full gap-2">
                <CreditCard className="w-4 h-4" />
                Add New Payment Method
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-600" />
                Billing History
              </CardTitle>
              <CardDescription>View your past invoices and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { id: 'INV-2024-001', date: 'Jan 15, 2024', amount: '$49.99', status: 'Paid' },
                  { id: 'INV-2023-012', date: 'Dec 15, 2023', amount: '$49.99', status: 'Paid' },
                  { id: 'INV-2023-011', date: 'Nov 15, 2023', amount: '$49.99', status: 'Paid' },
                ].map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50">
                    <div>
                      <p className="font-medium text-slate-800">{invoice.id}</p>
                      <p className="text-sm text-slate-500">{invoice.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-slate-800">{invoice.amount}</p>
                      <Badge className="bg-green-100 text-green-700">{invoice.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-6">
          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Key className="w-5 h-5 text-blue-600" />
                Password
              </CardTitle>
              <CardDescription>Update your password to keep your account secure</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input id="currentPassword" type="password" className="bg-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" className="bg-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input id="confirmPassword" type="password" className="bg-white" />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">Update Password</Button>
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-blue-600" />
                Two-Factor Authentication
              </CardTitle>
              <CardDescription>Add an extra layer of security to your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50">
                <div>
                  <p className="font-medium text-slate-800">Authenticator App</p>
                  <p className="text-sm text-slate-500">Use an authenticator app to generate codes</p>
                </div>
                <Badge className="bg-green-100 text-green-700">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50">
                <div>
                  <p className="font-medium text-slate-800">SMS Authentication</p>
                  <p className="text-sm text-slate-500">Receive codes via SMS</p>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-600" />
                Active Sessions
              </CardTitle>
              <CardDescription>Manage devices where you're currently logged in</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { device: 'Windows PC - Chrome', location: 'San Francisco, CA', current: true, lastActive: 'Now' },
                { device: 'iPhone 14 Pro - Safari', location: 'San Francisco, CA', current: false, lastActive: '2 hours ago' },
                { device: 'MacBook Pro - Firefox', location: 'Los Angeles, CA', current: false, lastActive: '3 days ago' },
              ].map((session, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-slate-50">
                  <div>
                    <p className="font-medium text-slate-800 flex items-center gap-2">
                      {session.device}
                      {session.current && <Badge className="bg-blue-100 text-blue-700">Current</Badge>}
                    </p>
                    <p className="text-sm text-slate-500">{session.location} • {session.lastActive}</p>
                  </div>
                  {!session.current && (
                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                      Revoke
                    </Button>
                  )}
                </div>
              ))}
              <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
                Sign out of all other sessions
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
