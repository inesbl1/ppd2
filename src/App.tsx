import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Home } from '@/pages/Home';
import { Login } from '@/pages/Login';
import { Signup } from '@/pages/Signup';
import { Dashboard } from '@/pages/Dashboard';
import { Profile } from '@/pages/Profile';
import { Missions } from '@/pages/Missions';
import { Publish } from '@/pages/Publish';
import { Messages } from '@/pages/Messages';
import { Payments } from '@/pages/Payments';
import { Analytics } from '@/pages/Analytics';
import { Contracts } from '@/pages/Contracts';
import { AI } from '@/pages/AI';
import { Settings } from '@/pages/Settings';
import { Support } from '@/pages/Support';
import { Notifications } from '@/pages/Notifications';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Routes with Layout */}
        <Route path="/" element={<Layout userRole="freelancer" />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="missions" element={<Missions />} />
          <Route path="publish" element={<Publish />} />
          <Route path="messages" element={<Messages />} />
          <Route path="payments" element={<Payments />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="ai" element={<AI />} />
          <Route path="settings" element={<Settings />} />
          <Route path="support" element={<Support />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
