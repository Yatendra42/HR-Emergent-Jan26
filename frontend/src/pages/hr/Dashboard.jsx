import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { 
  Users, 
  Clock, 
  UserPlus, 
  CalendarX, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  Calendar,
  BarChart3,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLeave } from '@/context/LeaveContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { hrStats, leaveTypes, getUpcomingHolidays, getUpcomingEvents } from '@/data/mockData';
import { cn } from '@/lib/utils';

const leaveTypeColors = {
  CL: 'bg-casual-light text-casual-dark border-casual/30',
  SL: 'bg-sick-light text-sick-dark border-sick/30',
  EL: 'bg-earned-light text-earned-dark border-earned/30'
};

// Statistics Card Component
const StatCard = ({ title, value, icon: Icon, trend, color, href }) => {
  const colorClasses = {
    blue: 'bg-primary/10 text-primary',
    yellow: 'bg-warning/10 text-warning',
    green: 'bg-success/10 text-success',
    orange: 'bg-sick/10 text-sick'
  };
  
  return (
    <Card className="card-interactive" onClick={() => href && (window.location.href = href)}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
            {trend && (
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-success" />
                {trend}
              </p>
            )}
          </div>
          <div className={cn("p-3 rounded-xl", colorClasses[color])}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function HRDashboard() {
  const { user } = useAuth();
  const { pendingRequests, approveLeave, rejectLeave } = useLeave();
  
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };
  
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  const handleQuickApprove = (requestId) => {
    approveLeave(requestId, user.name);
  };
  
  const handleQuickReject = (requestId) => {
    rejectLeave(requestId, user.name, 'Rejected from dashboard');
  };
  
  const upcomingHolidays = getUpcomingHolidays().slice(0, 3);
  const upcomingEvents = getUpcomingEvents().slice(0, 3);
  
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            {greeting()}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your HR activities today
          </p>
        </div>
        <Badge variant="outline" className="self-start sm:self-auto">
          HR Admin Portal
        </Badge>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Employees"
          value={hrStats.totalEmployees}
          icon={Users}
          color="blue"
          trend="+3 this month"
        />
        <StatCard
          title="Pending Approvals"
          value={pendingRequests.length}
          icon={Clock}
          color="yellow"
        />
        <StatCard
          title="New Joiners"
          value={hrStats.newJoiners}
          icon={UserPlus}
          color="green"
          trend="This month"
        />
        <StatCard
          title="On Leave Today"
          value={hrStats.employeesOnLeave}
          icon={CalendarX}
          color="orange"
        />
      </div>
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Approvals Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  Pending Approvals
                  {pendingRequests.length > 0 && (
                    <Badge className="bg-warning text-warning-foreground">
                      {pendingRequests.length}
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>Leave requests awaiting your action</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/hr/approvals">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              {pendingRequests.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p className="font-medium">All caught up!</p>
                  <p className="text-sm">No pending leave requests</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Days</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingRequests.slice(0, 5).map((request) => (
                      <TableRow key={request.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                {getInitials(request.employeeName)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{request.employeeName}</p>
                              <p className="text-xs text-muted-foreground">{request.department}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline"
                            className={cn("text-xs", leaveTypeColors[request.leaveType])}
                          >
                            {request.leaveType}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">
                          {format(new Date(request.startDate), 'MMM d')} - {format(new Date(request.endDate), 'MMM d')}
                        </TableCell>
                        <TableCell className="font-medium">{request.days}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 text-success hover:text-success hover:bg-success/10"
                              onClick={() => handleQuickApprove(request.id)}
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => handleQuickReject(request.id)}
                            >
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
        
        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Links */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/hr/employees/add">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add New Employee
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/hr/approvals">
                  <Clock className="h-4 w-4 mr-2" />
                  Review Approvals
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/hr/reports">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Reports
                </Link>
              </Button>
            </CardContent>
          </Card>
          
          {/* Upcoming Holidays */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Upcoming Holidays</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/hr/holidays">Manage</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingHolidays.map((holiday) => (
                <div key={holiday.id} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-destructive/10 rounded-lg flex flex-col items-center justify-center">
                    <span className="text-[10px] font-medium text-destructive">
                      {format(new Date(holiday.date), 'MMM')}
                    </span>
                    <span className="text-sm font-bold text-destructive">
                      {format(new Date(holiday.date), 'd')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{holiday.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{holiday.type}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          
          {/* Upcoming Events */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Upcoming Events</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/hr/holidays">Manage</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="p-2 bg-casual/5 rounded-lg">
                  <p className="text-sm font-medium">{event.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(event.date), 'MMM d')} • {event.time}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
