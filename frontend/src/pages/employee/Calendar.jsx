import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay, isWeekend, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useLeave } from '@/context/LeaveContext';
import { holidays, events } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function OfficeCalendarPage() {
  const { leaveRequests } = useLeave();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showMyLeaves, setShowMyLeaves] = useState(true);
  const [showHolidays, setShowHolidays] = useState(true);
  const [showEvents, setShowEvents] = useState(true);
  
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  // Get the day of week for the first day (0-6)
  const startDayOfWeek = monthStart.getDay();
  
  // Create array with empty slots for days before month start
  const calendarDays = Array(startDayOfWeek).fill(null).concat(daysInMonth);
  
  // Fill remaining slots to complete the grid (6 rows)
  while (calendarDays.length < 42) {
    calendarDays.push(null);
  }
  
  const getEventsForDay = (date) => {
    if (!date) return { holidays: [], events: [], leaves: [] };
    
    const dateStr = format(date, 'yyyy-MM-dd');
    
    return {
      holidays: showHolidays ? holidays.filter(h => h.date === dateStr) : [],
      events: showEvents ? events.filter(e => e.date === dateStr) : [],
      leaves: showMyLeaves ? leaveRequests.filter(l => 
        l.status === 'approved' && 
        dateStr >= l.startDate && 
        dateStr <= l.endDate
      ) : []
    };
  };
  
  const previousMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const goToToday = () => setCurrentDate(new Date());
  
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const upcomingHolidays = holidays
    .filter(h => new Date(h.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);
  
  const upcomingEvents = events
    .filter(e => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);
  
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Office Calendar</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Office Calendar</h1>
          <p className="text-muted-foreground">View holidays, events, and your leaves</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="icon" onClick={previousMonth}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <h2 className="text-xl font-semibold min-w-[180px] text-center">
                    {format(currentDate, 'MMMM yyyy')}
                  </h2>
                  <Button variant="outline" size="icon" onClick={nextMonth}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="outline" onClick={goToToday}>
                  Today
                </Button>
              </div>
              
              {/* Filters */}
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="myLeaves"
                    checked={showMyLeaves}
                    onCheckedChange={setShowMyLeaves}
                  />
                  <Label htmlFor="myLeaves" className="flex items-center gap-2 cursor-pointer">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    My Leaves
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="holidays"
                    checked={showHolidays}
                    onCheckedChange={setShowHolidays}
                  />
                  <Label htmlFor="holidays" className="flex items-center gap-2 cursor-pointer">
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    Holidays
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="events"
                    checked={showEvents}
                    onCheckedChange={setShowEvents}
                  />
                  <Label htmlFor="events" className="flex items-center gap-2 cursor-pointer">
                    <div className="w-3 h-3 rounded-full bg-casual" />
                    Events
                  </Label>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Week header */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map(day => (
                  <div 
                    key={day} 
                    className="text-center text-sm font-medium text-muted-foreground py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                  if (!day) {
                    return <div key={index} className="h-24 bg-muted/30 rounded-lg" />;
                  }
                  
                  const dayEvents = getEventsForDay(day);
                  const hasContent = dayEvents.holidays.length > 0 || dayEvents.events.length > 0 || dayEvents.leaves.length > 0;
                  
                  return (
                    <Popover key={index}>
                      <PopoverTrigger asChild>
                        <button
                          className={cn(
                            "h-24 p-1 rounded-lg text-left transition-colors relative overflow-hidden",
                            "hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                            isWeekend(day) && "bg-muted/30",
                            isToday(day) && "ring-2 ring-primary",
                            !isSameMonth(day, currentDate) && "opacity-50"
                          )}
                        >
                          <span className={cn(
                            "text-sm font-medium",
                            isToday(day) && "text-primary font-bold"
                          )}>
                            {format(day, 'd')}
                          </span>
                          
                          {/* Event indicators */}
                          <div className="mt-1 space-y-0.5">
                            {dayEvents.holidays.slice(0, 1).map((h, i) => (
                              <div 
                                key={i}
                                className="text-[10px] px-1 py-0.5 bg-destructive/10 text-destructive rounded truncate"
                              >
                                {h.name}
                              </div>
                            ))}
                            {dayEvents.events.slice(0, 1).map((e, i) => (
                              <div 
                                key={i}
                                className="text-[10px] px-1 py-0.5 bg-casual/10 text-casual rounded truncate"
                              >
                                {e.name}
                              </div>
                            ))}
                            {dayEvents.leaves.length > 0 && (
                              <div className="text-[10px] px-1 py-0.5 bg-primary/10 text-primary rounded truncate">
                                On Leave
                              </div>
                            )}
                            {(dayEvents.holidays.length + dayEvents.events.length + (dayEvents.leaves.length > 0 ? 1 : 0)) > 2 && (
                              <div className="text-[10px] text-muted-foreground">
                                +{(dayEvents.holidays.length + dayEvents.events.length + (dayEvents.leaves.length > 0 ? 1 : 0)) - 2} more
                              </div>
                            )}
                          </div>
                        </button>
                      </PopoverTrigger>
                      
                      {hasContent && (
                        <PopoverContent className="w-72" align="start">
                          <div className="space-y-3">
                            <p className="font-semibold">{format(day, 'EEEE, MMMM d, yyyy')}</p>
                            
                            {dayEvents.holidays.map((h, i) => (
                              <div key={i} className="p-2 bg-destructive/10 rounded-lg">
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 rounded-full bg-destructive" />
                                  <span className="font-medium text-sm">{h.name}</span>
                                </div>
                                <Badge variant="outline" className="mt-1 text-xs capitalize">
                                  {h.type}
                                </Badge>
                              </div>
                            ))}
                            
                            {dayEvents.events.map((e, i) => (
                              <div key={i} className="p-2 bg-casual/10 rounded-lg">
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 rounded-full bg-casual" />
                                  <span className="font-medium text-sm">{e.name}</span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">{e.time}</p>
                                {e.location && (
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                    <MapPin className="h-3 w-3" />
                                    {e.location}
                                  </div>
                                )}
                              </div>
                            ))}
                            
                            {dayEvents.leaves.map((l, i) => (
                              <div key={i} className="p-2 bg-primary/10 rounded-lg">
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 rounded-full bg-primary" />
                                  <span className="font-medium text-sm">Your Leave</span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {l.leaveType} - {l.reason}
                                </p>
                              </div>
                            ))}
                          </div>
                        </PopoverContent>
                      )}
                    </Popover>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Legend */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-destructive" />
                <span className="text-sm">Public Holidays</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-casual" />
                <span className="text-sm">Office Events</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-primary" />
                <span className="text-sm">My Approved Leaves</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded ring-2 ring-primary" />
                <span className="text-sm">Today</span>
              </div>
            </CardContent>
          </Card>
          
          {/* Upcoming Holidays */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Upcoming Holidays</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingHolidays.map((h) => (
                <div key={h.id} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-destructive/10 rounded-lg flex flex-col items-center justify-center">
                    <span className="text-[10px] font-medium text-destructive">
                      {format(new Date(h.date), 'MMM')}
                    </span>
                    <span className="text-sm font-bold text-destructive">
                      {format(new Date(h.date), 'd')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{h.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(h.date), 'EEEE')}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          
          {/* Upcoming Events */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingEvents.map((e) => (
                <div key={e.id} className="p-2 bg-casual/5 rounded-lg">
                  <p className="text-sm font-medium">{e.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(e.date), 'MMM d')} • {e.time}
                  </p>
                  {e.location && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      {e.location}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
