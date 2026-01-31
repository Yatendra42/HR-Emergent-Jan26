import { NavLink, useLocation } from 'react-router-dom';
import { 
  Home, 
  Calendar, 
  CalendarDays, 
  Users, 
  User, 
  FileText,
  CheckSquare,
  UserPlus,
  Settings,
  BarChart3,
  CalendarClock,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const employeeMenuItems = [
  { 
    name: 'Dashboard', 
    path: '/dashboard', 
    icon: Home 
  },
  { 
    name: 'Leave Management', 
    icon: Calendar,
    children: [
      { name: 'Apply Leave', path: '/leave/apply' },
      { name: 'Leave History', path: '/leave/history' }
    ]
  },
  { 
    name: 'My Profile', 
    path: '/profile', 
    icon: User 
  },
  { 
    name: 'Office Calendar', 
    path: '/calendar', 
    icon: CalendarDays 
  },
  { 
    name: 'Employee Directory', 
    path: '/directory', 
    icon: Users 
  }
];

const hrMenuItems = [
  { 
    name: 'HR Dashboard', 
    path: '/hr/dashboard', 
    icon: Home 
  },
  { 
    name: 'Leave Approvals', 
    path: '/hr/approvals', 
    icon: CheckSquare,
    badge: true
  },
  { 
    name: 'Leave Management', 
    icon: Calendar,
    children: [
      { name: 'Apply Leave', path: '/leave/apply' },
      { name: 'Leave History', path: '/leave/history' },
      { name: 'Manage Balances', path: '/hr/balances' }
    ]
  },
  { 
    name: 'Employees', 
    icon: Users,
    children: [
      { name: 'All Employees', path: '/hr/employees' },
      { name: 'Add Employee', path: '/hr/employees/add' }
    ]
  },
  { 
    name: 'Calendar Management', 
    icon: CalendarDays,
    children: [
      { name: 'Office Calendar', path: '/calendar' },
      { name: 'Manage Holidays', path: '/hr/holidays' }
    ]
  },
  { 
    name: 'Reports', 
    path: '/hr/reports', 
    icon: BarChart3 
  },
  { 
    name: 'Settings', 
    path: '/hr/settings', 
    icon: Settings 
  }
];

const MenuItem = ({ item, pendingCount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  const isActive = item.path === location.pathname || 
    (item.children && item.children.some(child => child.path === location.pathname));
  
  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
            isActive 
              ? "bg-primary/10 text-primary" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <div className="flex items-center gap-3">
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </div>
          {isOpen ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </button>
        {isOpen && (
          <div className="ml-4 mt-1 space-y-1 border-l border-border pl-4">
            {item.children.map((child) => (
              <NavLink
                key={child.path}
                to={child.path}
                className={({ isActive }) =>
                  cn(
                    "block px-3 py-2 rounded-lg text-sm transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )
                }
              >
                {child.name}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  }
  
  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        cn(
          "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
          isActive
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )
      }
    >
      <div className="flex items-center gap-3">
        <item.icon className="h-5 w-5" />
        <span>{item.name}</span>
      </div>
      {item.badge && pendingCount > 0 && (
        <span className="flex items-center justify-center h-5 min-w-[20px] px-1.5 text-xs font-semibold bg-warning text-warning-foreground rounded-full">
          {pendingCount}
        </span>
      )}
    </NavLink>
  );
};

export const Sidebar = ({ isOpen, onClose, pendingCount = 0 }) => {
  const { isHR } = useAuth();
  const menuItems = isHR ? hrMenuItems : employeeMenuItems;
  
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-16 left-0 bottom-0 z-50 w-64 bg-card border-r border-border transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
            {menuItems.map((item) => (
              <MenuItem 
                key={item.name} 
                item={item} 
                pendingCount={pendingCount}
              />
            ))}
          </nav>
          
          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="text-xs text-muted-foreground text-center">
              <p>HRMS Portal v1.0</p>
              <p className="mt-1">© 2025 Company Inc.</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
