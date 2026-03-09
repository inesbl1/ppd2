import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { WebGLBackground } from '@/components/WebGLBackground';
import { Cpu, Shield, Users, ArrowRight, Play } from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: 'Microservices Core',
    description: 'Decoupled architecture ensuring 99.9% uptime and hyper-scalability.',
  },
  {
    icon: Shield,
    title: 'Safe Escrow',
    description: 'Automated contract execution and secure payments for peace of mind.',
  },
  {
    icon: Users,
    title: 'Top 1% Talent',
    description: 'AI-curated matching between visionaries and world-class engineers.',
  },
];

const sideLabels = ['MODERN', 'DECENTRALIZED', 'SCALABLE'];

export function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <WebGLBackground />
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="text-slate-900 font-bold text-xl tracking-tight">NEXUS</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            PLATFORM
          </Link>
          <Link to="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            FREELANCERS
          </Link>
          <Link to="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            STARTUPS
          </Link>
          <Link to="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            ABOUT
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            LOG IN
          </Link>
          <Link to="/signup">
            <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6">
              GET STARTED
            </Button>
          </Link>
        </div>
      </nav>

      {/* Side Labels */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col gap-16">
        {sideLabels.map((label) => (
          <span
            key={label}
            className="text-xs font-medium text-slate-400 tracking-widest"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            {label}
          </span>
        ))}
      </div>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-200px)] px-4">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-center text-slate-800 tracking-tight leading-none">
          <span className="block">we bridge</span>
          <span className="block">talent.</span>
        </h1>
        
        <p className="mt-8 text-lg md:text-xl text-slate-500 text-center max-w-2xl">
          The premier microservices-powered platform for freelancers and startups.
        </p>
        
        <div className="mt-10 flex items-center gap-4">
          <Link to="/dashboard">
            <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 py-6 text-base font-medium group">
              Launch Dashboard
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button
            variant="outline"
            className="rounded-full px-8 py-6 text-base font-medium border-slate-300 hover:bg-slate-100"
          >
            <Play className="mr-2 w-4 h-4" />
            Watch Reel
          </Button>
        </div>
      </main>

      {/* Features Section */}
      <section className="relative z-10 px-8 pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-slate-700" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-8 py-6 flex items-center justify-between text-xs text-slate-400">
        <span>EST. 2025</span>
        <div className="flex items-center gap-6">
          <Link to="#" className="hover:text-slate-600 transition-colors">LEGAL</Link>
          <Link to="#" className="hover:text-slate-600 transition-colors">CONTACT</Link>
        </div>
      </footer>
    </div>
  );
}
