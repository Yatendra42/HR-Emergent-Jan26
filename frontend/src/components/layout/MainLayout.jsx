import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useLeave } from '@/context/LeaveContext';
import { cn } from '@/lib/utils';

export const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pendingRequests } = useLeave();
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        pendingCount={pendingRequests?.length || 0}
      />
      
      <main className={cn(
        "pt-16 transition-all duration-300",
        "lg:pl-64"
      )}>
        <div className="container-padding py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
