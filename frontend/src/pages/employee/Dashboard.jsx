import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { 
  Calendar, 
  Clock, 
  CalendarDays, 
  Gift, 
  MapPin,
  User,
  Mail,
  Phone,
  ArrowRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLeave } from '@/context/LeaveContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  getUpcomingHolidays, 
  getUpcomingEvents, 
  getUpcomingBirthdays,
  leaveTypes 
} from '@/data/mockData';
import { cn } from '@/lib/utils';

// Leave Balance Card Component
const LeaveBalanceCard = ({ type, data }) => {
  const typeConfig = leaveTypes.find(t => t.id === type);
  const percentage = (data.used / data.total) * 100;
  
  const colorClasses = {
    CL: 'text-casual border-l-casual',
    SL: 'text-sick border-l-sick',
    EL: 'text-earned border-l-earned'
  };
  
  const bgClasses = {
    CL: 'bg-casual-light',
    SL: 'bg-sick-light',
    EL: 'bg-earned-light'
  };
  
  const progressClasses = {
    CL: 'bg-casual',
    SL: 'bg-sick',
    EL: 'bg-earned'
  };
  
  return (
    <Card className={cn("border-l-4", colorClasses[type])}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className={cn("p-2 rounded-lg", bgClasses[type])}>
            <Calendar className={cn("h-5 w-5", colorClasses[type])} />
          </div>
          <Badge variant="outline" className="font-normal">
            {type}
          </Badge>
        </div>
        <CardTitle className="text-lg mt-2">{typeConfig?.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-end justify-between">
            <div>
              <span className={cn("text-4xl font-bold", colorClasses[type])}>
                {data.remaining}
              </span>
              <span className="text-muted-foreground text-sm ml-1">days left</span>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all duration-500", progressClasses[type])}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Total: {data.total}</span>
              <span>Used: {data.used}</span>
              <span>Remaining: {data.remaining}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Quick Actions Card
const QuickActionsCard = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Quick Actions</CardTitle>
        <CardDescription>Common tasks at your fingertips</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button asChild className="w-full justify-start" variant="default">
          <Link to="/leave/apply">
            <FileText className="h-4 w-4 mr-2" />
            Apply for Leave
          </Link>
        </Button>
        <Button asChild className="w-full justify-start" variant="outline">
          <Link to="/leave/history">
            <Clock className="h-4 w-4 mr-2" />
            View Leave History
          </Link>
        </Button>
        <Button asChild className="w-full justify-start" variant="outline">
          <Link to="/calendar">
            <CalendarDays className="h-4 w-4 mr-2" />
            Office Calendar
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

// Upcoming Leaves Card
const UpcomingLeavesCard = ({ leaveRequests }) => {
  const upcomingApproved = leaveRequests
    .filter(r => r.status === 'approved' && new Date(r.startDate) >= new Date())
    .slice(0, 3);
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg">Upcoming Leaves</CardTitle>
          <CardDescription>Your approved leave schedule</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/leave/history">View all</Link>
        </Button>
      </CardHeader>
      <CardContent>
        {upcomingApproved.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <Calendar className="h-10 w-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No upcoming leaves</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingApproved.map((leave) => (
              <div 
                key={leave.id}
                className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
              >
                <div className="flex-shrink-0 w-2 h-2 rounded-full bg-success" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">
                    {leaveTypes.find(t => t.id === leave.leaveType)?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(leave.startDate), 'MMM d')} - {format(new Date(leave.endDate), 'MMM d, yyyy')}
                  </p>
                </div>
                <Badge variant="outline" className="text-success border-success/30 bg-success-light">
                  {leave.days} {leave.days === 1 ? 'day' : 'days'}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Upcoming Holidays Card
const UpcomingHolidaysCard = () => {
  const holidays = getUpcomingHolidays().slice(0, 4);
  
  const typeColors = {
    national: 'bg-destructive/10 text-destructive',
    regional: 'bg-info/10 text-info',
    optional: 'bg-warning/10 text-warning'
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg">Upcoming Holidays</CardTitle>
          <CardDescription>Office holidays this quarter</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/calendar">View all</Link>
        </Button>
      </CardHeader>
      <CardContent>
        {holidays.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <CalendarDays className="h-10 w-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No upcoming holidays</p>
          </div>
        ) : (
          <div className="space-y-3">
            {holidays.map((holiday) => (
              <div 
                key={holiday.id}
                className="flex items-center gap-3"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-destructive/10 rounded-lg flex flex-col items-center justify-center">
                  <span className="text-xs font-medium text-destructive">
                    {format(new Date(holiday.date), 'MMM')}
                  </span>
                  <span className="text-lg font-bold text-destructive">
                    {format(new Date(holiday.date), 'd')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{holiday.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(holiday.date), 'EEEE')}
                  </p>
                </div>
                <Badge variant="outline" className={cn("text-xs capitalize", typeColors[holiday.type])}>
                  {holiday.type}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Upcoming Events Card
const UpcomingEventsCard = () => {
  const events = getUpcomingEvents().slice(0, 3);
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg">Upcoming Events</CardTitle>
          <CardDescription>Company events & activities</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/calendar">View all</Link>
        </Button>
      </CardHeader>
      <CardContent>
        {events.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <CalendarDays className="h-10 w-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No upcoming events</p>
          </div>
        ) : (
          <div className="space-y-3">
            {events.map((event) => (
              <div 
                key={event.id}
                className="flex items-start gap-3 p-3 bg-casual-light rounded-lg"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-casual/20 rounded-lg flex items-center justify-center">
                  <CalendarDays className="h-5 w-5 text-casual" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{event.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {format(new Date(event.date), 'MMM d, yyyy')} • {event.time}
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Upcoming Birthdays Card
const UpcomingBirthdaysCard = () => {
  const birthdays = getUpcomingBirthdays().slice(0, 4);
  
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg">Upcoming Birthdays</CardTitle>
          <CardDescription>Celebrate with your colleagues</CardDescription>
        </div>
        <Gift className="h-5 w-5 text-warning" />
      </CardHeader>
      <CardContent>
        {birthdays.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <Gift className="h-10 w-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No upcoming birthdays</p>
          </div>
        ) : (
          <div className="space-y-3">
            {birthdays.map((person) => (
              <div 
                key={person.id}
                className="flex items-center gap-3"
              >
                <Avatar className="h-10 w-10 border-2 border-warning/30">
                  <AvatarImage src={person.avatar} />
                  <AvatarFallback className="bg-warning/10 text-warning text-sm">
                    {getInitials(person.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{person.name}</p>
                  <p className="text-xs text-muted-foreground">{person.department}</p>
                </div>
                <Badge className="bg-warning/10 text-warning border-0">
                  {format(new Date(person.upcomingBirthday), 'MMM d')}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Reporting Manager Card
const ReportingManagerCard = ({ manager }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Reporting Manager</CardTitle>
        <CardDescription>Your direct supervisor</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarFallback className="bg-primary/10 text-primary text-lg">
              {getInitials(manager.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-medium">{manager.name}</p>
            <p className="text-sm text-muted-foreground">{manager.designation}</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-border space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span className="truncate">{manager.email}</span>
          </div>
          <div className="flex gap-2 mt-3">
            <Button variant="outline" size="sm" className="flex-1">
              <Mail className="h-4 w-4 mr-1" />
              Email
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Phone className="h-4 w-4 mr-1" />
              Call
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const { leaveBalances, leaveRequests } = useLeave();
  
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };
  
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            {greeting()}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your leave and activities
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm py-1">
            <TrendingUp className="h-3 w-3 mr-1" />
            2025-26 Cycle
          </Badge>
        </div>
      </div>
      
      {/* Leave Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <LeaveBalanceCard type="CL" data={leaveBalances.CL} />
        <LeaveBalanceCard type="SL" data={leaveBalances.SL} />
        <LeaveBalanceCard type="EL" data={leaveBalances.EL} />
      </div>
      
      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <QuickActionsCard />
            <UpcomingLeavesCard leaveRequests={leaveRequests} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UpcomingHolidaysCard />
            <UpcomingEventsCard />
          </div>
        </div>
        
        {/* Right Column - 1 col */}
        <div className="space-y-6">
          <UpcomingBirthdaysCard />
          {user?.reportingManager && (
            <ReportingManagerCard manager={user.reportingManager} />
          )}
        </div>
      </div>
    </div>
  );
}
