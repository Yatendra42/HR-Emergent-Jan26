import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, isWeekend, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  
  const startDayOfWeek = monthStart.getDay();
  const calendarDays = [...Array(startDayOfWeek).fill(null), ...daysInMonth];
  while (calendarDays.length < 42) {
    calendarDays.push(null);
  }
  
  const getEventsForDay = (date) => {
    if (!date) return { holidaysList: [], eventsList: [], leavesList: [] };
    const dateStr = format(date, 'yyyy-MM-dd');
    
    return {
      holidaysList: showHolidays ? holidays.filter(h => h.date === dateStr) : [],
      eventsList: showEvents ? events.filter(e => e.date === dateStr) : [],
      leavesList: showMyLeaves ? leaveRequests.filter(l => 
        l.status === 'approved' && dateStr >= l.startDate && dateStr <= l.endDate
      ) : []
    };
  };
  
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const upcomingHolidays = holidays
    .filter(h => new Date(h.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);
  
  return (
    <div className="space-y-6 animate-fade-in-up">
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
      
      <div>
        <h1 className="text-2xl font-bold">Office Calendar</h1>
        <p className="text-muted-foreground">View holidays, events, and your leaves</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="icon" onClick={() => setCurrentDate(subMonths(currentDate, 1))}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <h2 className="text-xl font-semibold min-w-[180px] text-center">
                    {format(currentDate, 'MMMM yyyy')}
                  </h2>
                  <Button variant="outline" size="icon" onClick={() => setCurrentDate(addMonths(currentDate, 1))}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="outline" onClick={() => setCurrentDate(new Date())}>Today</Button>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center space-x-2">
                  <Switch id="myLeaves" checked={showMyLeaves} onCheckedChange={setShowMyLeaves} />
                  <Label htmlFor="myLeaves" className="flex items-center gap-2 cursor-pointer">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    My Leaves
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="holidays" checked={showHolidays} onCheckedChange={setShowHolidays} />
                  <Label htmlFor="holidays" className="flex items-center gap-2 cursor-pointer">
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    Holidays
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="events" checked={showEvents} onCheckedChange={setShowEvents} />
                  <Label htmlFor="events" className="flex items-center gap-2 cursor-pointer">
                    <div className="w-3 h-3 rounded-full bg-casual" />
                    Events
                  </Label>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map(day => (
                  <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                  if (!day) {
                    return <div key={index} className="h-20 bg-muted/30 rounded-lg" />;
                  }
                  
                  const dayData = getEventsForDay(day);
                  
                  return (
                    <div
                      key={index}
                      className={cn(
                        "h-20 p-1 rounded-lg text-left relative overflow-hidden border",
                        isWeekend(day) && "bg-muted/30",
                        isToday(day) && "ring-2 ring-primary border-primary"
                      )}
                    >
                      <span className={cn(
                        "text-sm font-medium",
                        isToday(day) && "text-primary font-bold"
                      )}>
                        {format(day, 'd')}
                      </span>
                      
                      <div className="mt-1 space-y-0.5">
                        {dayData.holidaysList.slice(0, 1).map((h, i) => (
                          <div key={i} className="text-[10px] px-1 py-0.5 bg-destructive/10 text-destructive rounded truncate">
                            {h.name}
                          </div>
                        ))}
                        {dayData.eventsList.slice(0, 1).map((e, i) => (
                          <div key={i} className="text-[10px] px-1 py-0.5 bg-casual/10 text-casual rounded truncate">
                            {e.name}
                          </div>
                        ))}
                        {dayData.leavesList.length > 0 && (
                          <div className="text-[10px] px-1 py-0.5 bg-primary/10 text-primary rounded truncate">
                            On Leave
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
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
            </CardContent>
          </Card>
          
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
                    <p className="text-xs text-muted-foreground capitalize">{h.type}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
