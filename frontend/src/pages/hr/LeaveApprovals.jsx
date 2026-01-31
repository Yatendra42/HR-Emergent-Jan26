import { useState } from 'react';
import { format } from 'date-fns';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Filter,
  Search,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLeave } from '@/context/LeaveContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { leaveTypes, departments } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const leaveTypeColors = {
  CL: 'bg-casual-light text-casual-dark border-casual/30',
  SL: 'bg-sick-light text-sick-dark border-sick/30',
  EL: 'bg-earned-light text-earned-dark border-earned/30'
};

export default function LeaveApprovalsPage() {
  const { user } = useAuth();
  const { pendingRequests, approveLeave, rejectLeave } = useLeave();
  
  const [selectedRequests, setSelectedRequests] = useState([]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  const filteredRequests = pendingRequests.filter(req => {
    const matchesType = typeFilter === 'all' || req.leaveType === typeFilter;
    const matchesDept = deptFilter === 'all' || req.department === deptFilter;
    return matchesType && matchesDept;
  });
  
  const toggleSelectAll = () => {
    if (selectedRequests.length === filteredRequests.length) {
      setSelectedRequests([]);
    } else {
      setSelectedRequests(filteredRequests.map(r => r.id));
    }
  };
  
  const toggleSelect = (id) => {
    setSelectedRequests(prev => 
      prev.includes(id) 
        ? prev.filter(r => r !== id)
        : [...prev, id]
    );
  };
  
  const handleApprove = (requestId) => {
    approveLeave(requestId, user.name);
    toast.success('Leave approved successfully');
    setSelectedRequest(null);
  };
  
  const handleBulkApprove = () => {
    selectedRequests.forEach(id => {
      approveLeave(id, user.name);
    });
    toast.success(`${selectedRequests.length} leave requests approved`);
    setSelectedRequests([]);
  };
  
  const handleReject = () => {
    if (rejectReason.length < 10) {
      toast.error('Please provide a reason (minimum 10 characters)');
      return;
    }
    
    rejectLeave(selectedRequest.id, user.name, rejectReason);
    toast.success('Leave rejected');
    setShowRejectDialog(false);
    setSelectedRequest(null);
    setRejectReason('');
  };
  
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/hr/dashboard">HR Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Leave Approvals</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Pending Leave Approvals
            {pendingRequests.length > 0 && (
              <Badge className="bg-warning text-warning-foreground">
                {pendingRequests.length}
              </Badge>
            )}
          </h1>
          <p className="text-muted-foreground">Review and manage leave requests</p>
        </div>
      </div>
      
      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Leave Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {leaveTypes.map(type => (
                  <SelectItem key={type.id} value={type.id}>{type.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={deptFilter} onValueChange={setDeptFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <div className="flex-1" />
            
            {selectedRequests.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {selectedRequests.length} selected
                </span>
                <Button 
                  className="bg-success hover:bg-success/90"
                  onClick={handleBulkApprove}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve All
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setSelectedRequests([])}
                >
                  Clear
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {filteredRequests.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <CheckCircle className="h-16 w-16 mb-4 opacity-20" />
              <p className="text-lg font-medium">No pending requests</p>
              <p className="text-sm">All leave requests have been processed</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedRequests.length === filteredRequests.length}
                      onCheckedChange={toggleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Leave Type</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead className="text-center">Days</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Applied</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow 
                    key={request.id}
                    className={cn(
                      "hover:bg-muted/30 transition-colors",
                      selectedRequests.includes(request.id) && "bg-primary/5"
                    )}
                  >
                    <TableCell>
                      <Checkbox
                        checked={selectedRequests.includes(request.id)}
                        onCheckedChange={() => toggleSelect(request.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {getInitials(request.employeeName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{request.employeeName}</p>
                          <p className="text-xs text-muted-foreground">
                            {request.employeeId} • {request.department}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline"
                        className={cn(leaveTypeColors[request.leaveType])}
                      >
                        {leaveTypes.find(t => t.id === request.leaveType)?.name}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {format(new Date(request.startDate), 'MMM d')} - {format(new Date(request.endDate), 'MMM d, yyyy')}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center font-bold text-lg">
                      {request.days}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>Current: <span className="font-medium">{request.balance?.before}</span></p>
                        <p className="text-muted-foreground">After: {request.balance?.after}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {format(new Date(request.appliedDate), 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelectedRequest(request)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          className="bg-success hover:bg-success/90"
                          onClick={() => handleApprove(request.id)}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            setSelectedRequest(request);
                            setShowRejectDialog(true);
                          }}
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
      
      {/* Detail Dialog */}
      <Dialog open={!!selectedRequest && !showRejectDialog} onOpenChange={() => setSelectedRequest(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Leave Request Details</DialogTitle>
            <DialogDescription>Review request details before approval</DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-4">
              {/* Employee Info */}
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <Avatar className="h-14 w-14">
                  <AvatarFallback className="bg-primary/10 text-primary text-lg">
                    {getInitials(selectedRequest.employeeName)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg">{selectedRequest.employeeName}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedRequest.employeeId} • {selectedRequest.department}
                  </p>
                </div>
              </div>
              
              {/* Leave Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Leave Type</p>
                  <Badge className={cn("mt-1", leaveTypeColors[selectedRequest.leaveType])}>
                    {leaveTypes.find(t => t.id === selectedRequest.leaveType)?.name}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Days</p>
                  <p className="text-2xl font-bold">{selectedRequest.days}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Dates</p>
                  <p className="font-medium">
                    {format(new Date(selectedRequest.startDate), 'MMMM d')} - {format(new Date(selectedRequest.endDate), 'MMMM d, yyyy')}
                  </p>
                </div>
              </div>
              
              {/* Reason */}
              <div>
                <p className="text-sm text-muted-foreground mb-1">Reason</p>
                <p className="p-3 bg-muted rounded-lg text-sm">{selectedRequest.reason}</p>
              </div>
              
              {/* Balance */}
              <div className="p-4 bg-info-light rounded-lg">
                <p className="text-sm font-medium text-info-dark mb-2">Balance Impact</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Current Balance</p>
                    <p className="text-lg font-bold">{selectedRequest.balance?.before} days</p>
                  </div>
                  <div className="text-2xl">→</div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">After Approval</p>
                    <p className="text-lg font-bold">{selectedRequest.balance?.after} days</p>
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => setSelectedRequest(null)}>
                  Cancel
                </Button>
                <Button 
                  variant="destructive"
                  onClick={() => setShowRejectDialog(true)}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button 
                  className="bg-success hover:bg-success/90"
                  onClick={() => handleApprove(selectedRequest.id)}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={() => {
        setShowRejectDialog(false);
        setRejectReason('');
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reject Leave Request</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejection (minimum 10 characters)
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Textarea
              placeholder="Enter rejection reason..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={4}
            />
            <p className="text-xs text-muted-foreground text-right">
              {rejectReason.length}/200
            </p>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowRejectDialog(false);
              setRejectReason('');
            }}>
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={handleReject}
              disabled={rejectReason.length < 10}
            >
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
