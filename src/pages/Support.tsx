import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  HelpCircle,
  MessageSquare,
  Mail,
  Phone,
  FileText,
  BookOpen,
  Video,
  Search,
  ChevronRight,
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  CreditCard,
  Shield,
  Users,
  Zap,
} from 'lucide-react';

const faqCategories = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: Zap,
    questions: [
      {
        q: 'How do I create a freelancer account?',
        a: 'Click "Sign Up" on the homepage, select "Freelancer", and fill in your professional details. You\'ll need to verify your email and complete your profile to start applying for missions.',
      },
      {
        q: 'How do I post a mission as a company?',
        a: 'Navigate to the "Post Mission" section from your dashboard. Fill in the project details, budget range, required skills, and deadline. Your mission will be visible to relevant freelancers once published.',
      },
      {
        q: 'What information should I include in my profile?',
        a: 'Include a professional photo, detailed bio, skills with proficiency levels, portfolio projects, hourly rate, and availability. A complete profile increases your chances of getting hired.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments & Billing',
    icon: CreditCard,
    questions: [
      {
        q: 'How do payments work on FreelanceHub?',
        a: 'Payments are milestone-based. Clients fund milestones upfront, and funds are released to freelancers upon milestone approval. We support various withdrawal methods including bank transfer and PayPal.',
      },
      {
        q: 'What are the platform fees?',
        a: 'FreelanceHub charges a 10% service fee on all transactions. This covers payment processing, dispute resolution, and platform maintenance. There are no hidden fees.',
      },
      {
        q: 'How long does withdrawal take?',
        a: 'Standard withdrawals take 3-5 business days. Express withdrawals (additional 1% fee) are processed within 24 hours. Bank transfers may take longer depending on your financial institution.',
      },
    ],
  },
  {
    id: 'missions',
    title: 'Missions & Contracts',
    icon: Briefcase,
    questions: [
      {
        q: 'How do I apply for a mission?',
        a: 'Browse available missions, click on one that matches your skills, and submit a proposal. Include your approach, timeline, and any relevant portfolio pieces. Stand out by personalizing each proposal.',
      },
      {
        q: 'What happens after I\'m hired?',
        a: 'Once hired, you\'ll receive a contract to review and sign digitally. After both parties sign, the first milestone is funded and you can begin work. Communicate regularly through the platform.',
      },
      {
        q: 'How do disputes get resolved?',
        a: 'If you encounter issues, first try to resolve them directly with the other party. If unsuccessful, contact our support team. We have a dedicated dispute resolution process with mediation services.',
      },
    ],
  },
  {
    id: 'security',
    title: 'Security & Privacy',
    icon: Shield,
    questions: [
      {
        q: 'How is my data protected?',
        a: 'We use industry-standard encryption (AES-256) for all data at rest and in transit. Your personal information is never shared with third parties without consent. We are GDPR compliant.',
      },
      {
        q: 'How do I enable two-factor authentication?',
        a: 'Go to Settings > Security > Two-Factor Authentication. You can use an authenticator app or SMS verification. We highly recommend enabling 2FA for account security.',
      },
      {
        q: 'What should I do if my account is compromised?',
        a: 'Immediately change your password and enable 2FA. Review recent activity and revoke any suspicious sessions. Contact support if you notice unauthorized transactions.',
      },
    ],
  },
];

const helpResources = [
  {
    title: 'Documentation',
    description: 'Comprehensive guides and tutorials',
    icon: BookOpen,
    link: '#',
  },
  {
    title: 'Video Tutorials',
    description: 'Step-by-step video walkthroughs',
    icon: Video,
    link: '#',
  },
  {
    title: 'API Reference',
    description: 'For developers and integrations',
    icon: FileText,
    link: '#',
  },
  {
    title: 'Community Forum',
    description: 'Connect with other users',
    icon: Users,
    link: '#',
  },
];

const ticketHistory = [
  {
    id: 'TKT-2024-0042',
    subject: 'Payment not received for completed milestone',
    status: 'resolved',
    date: 'Jan 20, 2024',
    lastUpdate: '2 days ago',
  },
  {
    id: 'TKT-2024-0038',
    subject: 'Profile verification taking too long',
    status: 'in_progress',
    date: 'Jan 18, 2024',
    lastUpdate: '5 hours ago',
  },
  {
    id: 'TKT-2024-0031',
    subject: 'Unable to upload portfolio images',
    status: 'resolved',
    date: 'Jan 15, 2024',
    lastUpdate: '5 days ago',
  },
];

export function Support() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'resolved':
        return <Badge className="bg-green-100 text-green-700"><CheckCircle2 className="w-3 h-3 mr-1" />Resolved</Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-100 text-blue-700"><Clock className="w-3 h-3 mr-1" />In Progress</Badge>;
      case 'open':
        return <Badge className="bg-amber-100 text-amber-700"><AlertCircle className="w-3 h-3 mr-1" />Open</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800">Help & Support</h1>
        <p className="text-slate-500 mt-1">Find answers, get help, and contact our support team</p>
        
        {/* Search Bar */}
        <div className="relative mt-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Search for help articles, FAQs, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-4 py-6 text-lg bg-white border-slate-200 shadow-sm"
          />
        </div>
      </div>

      {/* Quick Help Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {faqCategories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(isSelected ? null : category.id)}
              className={`p-4 rounded-xl border transition-all text-left ${
                isSelected
                  ? 'bg-blue-50 border-blue-200 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-blue-200 hover:bg-blue-50/50'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                isSelected ? 'bg-blue-100' : 'bg-slate-100'
              }`}>
                <Icon className={`w-5 h-5 ${isSelected ? 'text-blue-600' : 'text-slate-600'}`} />
              </div>
              <h3 className={`font-medium ${isSelected ? 'text-blue-700' : 'text-slate-800'}`}>
                {category.title}
              </h3>
              <p className="text-sm text-slate-500 mt-1">{category.questions.length} articles</p>
            </button>
          );
        })}
      </div>

      {/* FAQ Section */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            Frequently Asked Questions
          </CardTitle>
          <CardDescription>
            {selectedCategory
              ? `Showing questions for: ${faqCategories.find(c => c.id === selectedCategory)?.title}`
              : 'Browse common questions or select a category above'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="space-y-2">
            {(selectedCategory
              ? faqCategories.filter(c => c.id === selectedCategory)
              : faqCategories
            ).map((category) =>
              category.questions.map((item, idx) => (
                <AccordionItem
                  key={`${category.id}-${idx}`}
                  value={`${category.id}-${idx}`}
                  className="border border-slate-200 rounded-xl px-4 data-[state=open]:bg-slate-50"
                >
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-3 text-left">
                      <Badge variant="secondary" className="bg-slate-100 text-slate-600 shrink-0">
                        {category.title}
                      </Badge>
                      <span className="font-medium text-slate-800">{item.q}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 pb-4">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))
            )}
          </Accordion>
        </CardContent>
      </Card>

      {/* Help Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {helpResources.map((resource) => {
          const Icon = resource.icon;
          return (
            <Card key={resource.title} className="border-slate-200/80 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  {resource.title}
                  <ExternalLink className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-slate-500 mt-1">{resource.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Contact Support & Ticket History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Form */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              Contact Support
            </CardTitle>
            <CardDescription>Can't find what you need? Send us a message</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="Brief description of your issue" className="bg-white" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" placeholder="Select a category" className="bg-white" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Describe your issue in detail..."
                className="bg-white min-h-[120px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="attachment">Attachments (optional)</Label>
              <Input id="attachment" type="file" className="bg-white" />
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Submit Support Ticket
            </Button>
          </CardContent>
        </Card>

        {/* Support Ticket History */}
        <Card className="border-slate-200/80 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Your Support Tickets
            </CardTitle>
            <CardDescription>Track the status of your support requests</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {ticketHistory.map((ticket) => (
              <div
                key={ticket.id}
                className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-sm font-medium text-blue-600">{ticket.id}</span>
                  {getStatusBadge(ticket.status)}
                </div>
                <h4 className="font-medium text-slate-800">{ticket.subject}</h4>
                <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                  <span>Created: {ticket.date}</span>
                  <span>•</span>
                  <span>Updated: {ticket.lastUpdate}</span>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              View All Tickets
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Contact Methods */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Other Ways to Reach Us</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-slate-800">Email Support</h4>
                <p className="text-sm text-blue-600">support@freelancehub.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-slate-800">Live Chat</h4>
                <p className="text-sm text-slate-500">Available 24/7</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <Phone className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-slate-800">Phone Support</h4>
                <p className="text-sm text-slate-500">Mon-Fri, 9AM-6PM PST</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
