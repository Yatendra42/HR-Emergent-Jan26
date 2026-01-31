import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LeaveProvider } from "@/context/LeaveContext";

// Pages
import LoginPage from "@/pages/LoginPage";
import EmployeeDashboard from "@/pages/employee/Dashboard";
import LeaveApplyPage from "@/pages/employee/LeaveApply";
import LeaveHistoryPage from "@/pages/employee/LeaveHistory";
import OfficeCalendarPage from "@/pages/employee/Calendar";
import EmployeeDirectoryPage from "@/pages/employee/Directory";
import ProfilePage from "@/pages/employee/Profile";
import HRDashboard from "@/pages/hr/Dashboard";
import LeaveApprovalsPage from "@/pages/hr/LeaveApprovals";
import EmployeeManagementPage from "@/pages/hr/EmployeeManagement";

// Layout
import { MainLayout } from "@/components/layout/MainLayout";

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to={user?.role === 'hr' ? '/hr/dashboard' : '/dashboard'} replace />;
  }
  
  return children;
};

// Public Route Component (redirects if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (isAuthenticated) {
    return <Navigate to={user?.role === 'hr' ? '/hr/dashboard' : '/dashboard'} replace />;
  }
  
  return children;
};

// App Routes Component
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      
      {/* Protected Routes with Layout */}
      <Route
        element={
          <ProtectedRoute>
            <LeaveProvider>
              <MainLayout />
            </LeaveProvider>
          </ProtectedRoute>
        }
      >
        {/* Employee Routes */}
        <Route path="/dashboard" element={<EmployeeDashboard />} />
        <Route path="/leave/apply" element={<LeaveApplyPage />} />
        <Route path="/leave/history" element={<LeaveHistoryPage />} />
        <Route path="/calendar" element={<OfficeCalendarPage />} />
        <Route path="/directory" element={<EmployeeDirectoryPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        
        {/* HR Routes */}
        <Route path="/hr/dashboard" element={<HRDashboard />} />
        <Route path="/hr/approvals" element={<LeaveApprovalsPage />} />
        <Route path="/hr/employees" element={<EmployeeManagementPage />} />
        <Route path="/hr/employees/add" element={<EmployeeManagementPage />} />
        <Route path="/hr/balances" element={<LeaveHistoryPage />} />
        <Route path="/hr/holidays" element={<OfficeCalendarPage />} />
        <Route path="/hr/reports" element={<HRDashboard />} />
        <Route path="/hr/settings" element={<ProfilePage />} />
      </Route>
      
      {/* Redirect root to login or dashboard */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* 404 - Redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
          <Toaster position="top-right" richColors closeButton />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
