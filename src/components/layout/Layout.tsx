import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { WebGLBackground } from '../WebGLBackground';

interface LayoutProps {
  userRole?: 'freelancer' | 'company';
}

export function Layout({ userRole = 'freelancer' }: LayoutProps) {
  return (
    <div className="min-h-screen">
      <WebGLBackground />
      <Sidebar userRole={userRole} />
      <div className="ml-64">
        <Header userRole={userRole} />
        <main className="p-6 relative z-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function AuthLayout() {
  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <WebGLBackground />
      <div className="relative z-10 w-full flex">
        <Outlet />
      </div>
    </div>
  );
}
