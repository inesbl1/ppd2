import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { WebGLBackground } from '@/components/WebGLBackground';
import { Mail, Lock, Shield, Zap, Globe, Eye, EyeOff } from 'lucide-react';

const features = [
  {
    icon: Shield,
    text: 'Vetted professionals and secure payments',
  },
  {
    icon: Zap,
    text: 'Fast-track hiring with AI matching',
  },
  {
    icon: Globe,
    text: 'Join a community of 2M+ members',
  },
];

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-white font-['Space_Grotesk',sans-serif] relative">
      {/* Fullscreen Background Layer */}
      <WebGLBackground />
      
      {/* Hero Left Section */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-between p-12 lg:p-20">
        {/* Logo and Navigation */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Zap className="text-white w-6 h-6 fill-current" />
          </div>
          <span className="text-slate-900 font-bold text-2xl tracking-tight">FreelanceHub</span>
        </div>

        {/* Content Area */}
        <div className="max-w-xl">
          <h1 className="text-6xl font-bold text-slate-800 leading-[1.1] mb-8 tracking-tighter">
            Scale your vision with elite talent.
          </h1>
          <p className="text-slate-500 text-xl mb-12 font-medium leading-relaxed">
            Connect with top-tier freelancers or find your next career-defining project in our global marketplace.
          </p>

          {/* Feature List (as seen in the photo) */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-5"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0 border border-blue-100">
                  <feature.icon className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-slate-700 font-semibold text-lg">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-sm font-medium text-slate-400">
          © 2024 FreelanceHub Inc. All rights reserved.
        </p>
      </div>

      {/* Right Form Section (Opaque to match layout photo style) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white/80 backdrop-blur-3xl lg:border-l border-slate-100 relative z-20">
        <div className="w-full max-w-md">
          {/* Welcome Text */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">Welcome back</h2>
            <p className="text-slate-500 font-medium">Log in to manage your projects and matches.</p>
          </div>

          {/* Login/Signup Toggle Buttons (As seen in the photo) */}
          <div className="flex bg-slate-100/80 p-1.5 rounded-2xl mb-10">
            <Link
              to="/signup"
              className="flex-1 py-3 text-sm font-bold text-slate-500 text-center rounded-xl hover:text-slate-800 transition-all"
            >
              Sign Up
            </Link>
            <button className="flex-1 py-3 text-sm font-bold text-white bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20 border border-blue-400/50">
              Log In
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-slate-600 ml-1">Email Address</Label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <Input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-14 bg-slate-50/50 border-slate-200 rounded-2xl text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-blue-600/5 transition-all text-lg font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2 ml-1">
                <Label className="text-sm font-bold text-slate-600">Password</Label>
                <Link to="#" className="text-sm font-bold text-blue-600 hover:text-blue-700">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12 h-14 bg-slate-50/50 border-slate-200 rounded-2xl text-slate-800 placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-blue-600/5 transition-all text-lg font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-lg font-bold group shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all"
            >
              Log In
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Button>
          </form>

          {/* Social Logins */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Or continue with</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 h-14 border border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all font-bold text-slate-700">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 h-14 border border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all font-bold text-slate-700">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#0A66C2">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span>LinkedIn</span>
            </button>
          </div>

          <p className="text-center mt-8 text-slate-500 font-medium">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-blue-600 font-bold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
