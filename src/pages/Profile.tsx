import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  MapPin,
  Clock,
  Shield,
  Star,
  MessageSquare,
  Briefcase,
  ExternalLink,
  Globe,
  TrendingUp,
  DollarSign,
} from 'lucide-react';
import { currentUser } from '@/data/mock';

const reviews = [
  {
    id: '1',
    author: 'TechCorp Inc.',
    avatar: 'TC',
    project: 'Fixed-price project',
    date: 'Dec 2023',
    rating: 5,
    content:
      "Alex is one of the best developers we've worked with. Extremely efficient, communicative, and the UI polish is next level. Highly recommended!",
  },
  {
    id: '2',
    author: 'Sarah Jenkins',
    company: 'StartupX',
    avatar: 'SJ',
    project: 'Hourly project (45 hrs)',
    date: 'Nov 2023',
    rating: 5,
    content:
      'Delivered ahead of schedule and handled the React complex state logic perfectly. Will definitely hire again for our next phase.',
  },
];

const workHistory = [
  {
    id: '1',
    title: 'Global Fintech Dashboard',
    contract: 'Contract #88219',
    status: 'completed',
    earnings: 8500,
    duration: '3 months',
    feedback: 5,
  },
  {
    id: '2',
    title: 'Crypto Exchange Mobile App',
    contract: 'Contract #88102',
    status: 'in_progress',
    earnings: 6000,
    duration: '2 months',
    feedback: null,
  },
  {
    id: '3',
    title: 'B2B SaaS UI Refactor',
    contract: 'Contract #87955',
    status: 'completed',
    earnings: 4200,
    duration: '6 weeks',
    feedback: 5,
  },
];

export function Profile() {
  const [activeTab, setActiveTab] = useState('portfolio');
  const user = currentUser;

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="border-slate-200/80 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600" />
        <CardContent className="relative pt-0 pb-6">
          <div className="flex flex-col md:flex-row md:items-end -mt-12 mb-6 gap-4">
            <Avatar className="w-24 h-24 ring-4 ring-white">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-blue-100 text-blue-600 text-2xl font-bold">
                {user.name.split(' ').map((n) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <h1 className="text-2xl font-bold text-slate-800">{user.name}</h1>
                <Badge className="w-fit bg-blue-100 text-blue-700 hover:bg-blue-100">
                  <Shield className="w-3 h-3 mr-1" />
                  Identity Verified
                </Badge>
              </div>
              <p className="text-slate-600 mt-1">{user.title}</p>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {user.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Local time: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <MessageSquare className="w-4 h-4" />
                Message
              </Button>
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Briefcase className="w-4 h-4" />
                Hire {user.name.split(' ')[0]}
              </Button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-slate-200">
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-800">{user.stats.jobSuccess}%</p>
              <p className="text-sm text-slate-500 mt-1">Job Success</p>
              <Progress value={user.stats.jobSuccess} className="h-1.5 mt-2" />
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-800">${(user.stats.totalEarnings / 1000).toFixed(0)}k+</p>
              <p className="text-sm text-slate-500 mt-1">Total Earnings</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-800">{user.stats.totalProjects}</p>
              <p className="text-sm text-slate-500 mt-1">Projects Completed</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-800">${user.stats.hourlyRate}/hr</p>
              <p className="text-sm text-slate-500 mt-1">Hourly Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white border border-slate-200 p-1">
          <TabsTrigger value="portfolio" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Portfolio
          </TabsTrigger>
          <TabsTrigger value="skills" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Skills & Expertise
          </TabsTrigger>
          <TabsTrigger value="reviews" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Reviews ({reviews.length})
          </TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600">
            Work History
          </TabsTrigger>
        </TabsList>

        {/* Portfolio Tab */}
        <TabsContent value="portfolio" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {user.portfolio.map((project) => (
              <Card
                key={project.id}
                className="group border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button variant="outline" className="gap-2">
              View All Projects
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-slate-200/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Technical Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <span className="font-medium text-slate-700">{skill.name}</span>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          skill.level === 'expert'
                            ? 'bg-green-100 text-green-700'
                            : skill.level === 'intermediate'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {skill.level}
                      </Badge>
                      <span className="text-xs text-slate-400">({skill.endorsements})</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-600" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { language: 'English', level: 'Native', proficiency: 100 },
                    { language: 'Spanish', level: 'Fluent', proficiency: 85 },
                    { language: 'German', level: 'Conversational', proficiency: 60 },
                  ].map((lang) => (
                    <div key={lang.language} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-slate-700">{lang.language}</p>
                        <p className="text-sm text-slate-500">{lang.level}</p>
                      </div>
                      <Progress value={lang.proficiency} className="w-24 h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-6">
          <Card className="border-slate-200/80 shadow-sm">
            <CardContent className="p-6">
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 bg-blue-100">
                          <AvatarFallback className="bg-blue-100 text-blue-600 font-medium">
                            {review.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-slate-800">{review.author}</p>
                          <p className="text-sm text-slate-500">
                            {review.project} • {review.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-600 italic">&quot;{review.content}&quot;</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Work History Tab */}
        <TabsContent value="history" className="space-y-6">
          <Card className="border-slate-200/80 shadow-sm">
            <CardContent className="p-6">
              <div className="space-y-6">
                {workHistory.map((work) => (
                  <div key={work.id} className="pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-slate-800">{work.title}</h4>
                        <p className="text-sm text-slate-500 mt-1">{work.contract}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {work.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {work.earnings.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          className={
                            work.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-blue-100 text-blue-700'
                          }
                        >
                          {work.status === 'completed' ? 'Completed' : 'In Progress'}
                        </Badge>
                        {work.feedback && (
                          <div className="flex items-center gap-1 mt-2 justify-end">
                            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                            <span className="text-sm font-medium">{work.feedback}.0</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
