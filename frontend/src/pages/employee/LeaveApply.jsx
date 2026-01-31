import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, differenceInBusinessDays, addDays, isWeekend } from 'date-fns';
import { Calendar as CalendarIcon, Info, ArrowLeft, CheckCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLeave } from '@/context/LeaveContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import { leaveTypes, holidays } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Calculate working days between two dates
const calculateWorkingDays = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;
  
  let count = 0;
  let current = new Date(startDate);
  const end = new Date(endDate);
  
  while (current <= end) {
    if (!isWeekend(current)) {
      // Check if it's not a holiday
      const dateStr = format(current, 'yyyy-MM-dd');
      const isHoliday = holidays.some(h => h.date === dateStr);
      if (!isHoliday) {
        count++;
      }
    }
    current = addDays(current, 1);
  }
  
  return count;
};

export default function LeaveApplyPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { leaveBalances, applyLeave } = useLeave();
  
  const [leaveType, setLeaveType] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const workingDays = calculateWorkingDays(startDate, endDate);
  const selectedTypeBalance = leaveType ? leaveBalances[leaveType] : null;
  
  const isValid = leaveType && startDate && endDate && reason.length >= 10 && workingDays > 0;
  const hasInsufficientBalance = selectedTypeBalance && workingDays > selectedTypeBalance.remaining;
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isValid || hasInsufficientBalance) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    applyLeave({
      leaveType,
      startDate: format(startDate, 'yyyy-MM-dd'),
      endDate: format(endDate, 'yyyy-MM-dd'),
      days: workingDays,
      reason
    });
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    toast.success('Leave application submitted successfully!', {
      description: 'Your request has been sent for approval.'
    });
    
    // Redirect after showing success
    setTimeout(() => {
      navigate('/leave/history');
    }, 2000);
  };
  
  const colorClasses = {
    CL: { text: 'text-casual', bg: 'bg-casual-light', progress: 'bg-casual' },
    SL: { text: 'text-sick', bg: 'bg-sick-light', progress: 'bg-sick' },
    EL: { text: 'text-earned', bg: 'bg-earned-light', progress: 'bg-earned' }
  };
  
  if (showSuccess) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] animate-fade-in-up">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-10 pb-8">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Leave Application Submitted!</h2>
            <p className="text-muted-foreground mb-4">
              Your leave request has been sent to your manager for approval.
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecting to leave history...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }
  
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
            <BreadcrumbLink href="/leave/history">Leave Management</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Apply Leave</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Apply for Leave</h1>
          <p className="text-muted-foreground">Submit a new leave request</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form Column */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Leave Application Form</CardTitle>
              <CardDescription>
                Fill in the details below to submit your leave request
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Leave Type */}
                <div className="space-y-2">
                  <Label htmlFor="leaveType">
                    Leave Type <span className="text-destructive">*</span>
                  </Label>
                  <Select value={leaveType} onValueChange={setLeaveType}>
                    <SelectTrigger id="leaveType">
                      <SelectValue placeholder="Select leave type" />
                    </SelectTrigger>
                    <SelectContent>
                      {leaveTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              "w-3 h-3 rounded-full",
                              type.id === 'CL' && 'bg-casual',
                              type.id === 'SL' && 'bg-sick',
                              type.id === 'EL' && 'bg-earned'
                            )} />
                            <span>{type.name}</span>
                            <span className="text-muted-foreground ml-2">
                              (Available: {leaveBalances[type.id]?.remaining} days)
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Date Range */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>
                      From Date <span className="text-destructive">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !startDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {startDate ? format(startDate, 'PPP') : 'Select start date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={startDate}
                          onSelect={(date) => {
                            setStartDate(date);
                            if (endDate && date > endDate) {
                              setEndDate(null);
                            }
                          }}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>
                      To Date <span className="text-destructive">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !endDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {endDate ? format(endDate, 'PPP') : 'Select end date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={endDate}
                          onSelect={setEndDate}
                          disabled={(date) => date < (startDate || new Date())}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                
                {/* Number of Days */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label>Total Days</Label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Excludes weekends and holidays</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <span className="text-2xl font-bold">{workingDays}</span>
                    <span className="text-muted-foreground">working day{workingDays !== 1 ? 's' : ''}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Calculated excluding weekends and public holidays
                  </p>
                </div>
                
                {/* Reason */}
                <div className="space-y-2">
                  <Label htmlFor="reason">
                    Reason for Leave <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="reason"
                    placeholder="Please provide a detailed reason (minimum 10 characters)"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{reason.length < 10 && reason.length > 0 && 'Minimum 10 characters required'}</span>
                    <span>{reason.length}/500</span>
                  </div>
                </div>
                
                {/* Insufficient Balance Warning */}
                {hasInsufficientBalance && (
                  <Alert variant="destructive">
                    <Info className="h-4 w-4" />
                    <AlertTitle>Insufficient Balance</AlertTitle>
                    <AlertDescription>
                      You only have {selectedTypeBalance.remaining} day(s) remaining for this leave type.
                      Please reduce the number of days or choose a different leave type.
                    </AlertDescription>
                  </Alert>
                )}
                
                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    type="submit"
                    className="flex-1 sm:flex-none"
                    disabled={!isValid || hasInsufficientBalance || isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        <span>Submitting...</span>
                      </div>
                    ) : (
                      'Submit Application'
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                    className="flex-1 sm:flex-none"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
        
        {/* Balance Summary Column */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Your Leave Balance</CardTitle>
              <CardDescription>
                <Badge variant="outline">2025-26 Cycle</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {leaveTypes.map((type) => {
                const balance = leaveBalances[type.id];
                const percentage = (balance.used / balance.total) * 100;
                const colors = colorClasses[type.id];
                const isSelected = leaveType === type.id;
                
                return (
                  <div 
                    key={type.id}
                    className={cn(
                      "p-4 rounded-lg border-2 transition-all",
                      isSelected ? 'border-primary bg-primary/5' : 'border-transparent bg-muted/30'
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-3 h-3 rounded-full", colors.progress)} />
                        <span className="font-medium">{type.name}</span>
                      </div>
                      <span className={cn("text-2xl font-bold", colors.text)}>
                        {balance.remaining}
                      </span>
                    </div>
                    
                    <div className="space-y-1.5">
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full rounded-full", colors.progress)}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Total: {balance.total}</span>
                        <span>Used: {balance.used}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
          
          {/* Preview after leave */}
          {leaveType && workingDays > 0 && selectedTypeBalance && !hasInsufficientBalance && (
            <Card className="border-primary/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-primary">After This Leave</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">New Balance</p>
                    <p className="text-sm font-medium">
                      {leaveTypes.find(t => t.id === leaveType)?.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={cn("text-3xl font-bold", colorClasses[leaveType].text)}>
                      {selectedTypeBalance.remaining - workingDays}
                    </span>
                    <p className="text-xs text-muted-foreground">
                      days remaining
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
