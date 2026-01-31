import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Ban, 
  Eye, 
  X,
  Download,
  Filter,
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  FileText
} from 'lucide-react';
import { useLeave } from '@/context/LeaveContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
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
} from '@/components/ui/dialog';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { leaveTypes } from '@/data/mockData';
import { cn } from '@/lib/utils';

const statusConfig = {
  pending: { 
    label: 'Pending', 
    icon: Clock, 
    className: 'bg-warning-light text-warning-dark border-warning/30' 
  },
  approved: { 
    label: 'Approved', 
    icon: CheckCircle, 
    className: 'bg-success-light text-success-dark border-success/30' 
  },
  rejected: { 
    label: 'Rejected', 
    icon: XCircle, 
    className: 'bg-destructive-light text-destructive-dark border-destructive/30' 
  },
  cancelled: { 
    label: 'Cancelled', 
    icon: Ban, 
    className: 'bg-muted text-muted-foreground border-border' 
  }
};

const leaveTypeColors = {
  CL: 'bg-casual-light text-casual-dark border-casual/30',
  SL: 'bg-sick-light text-sick-dark border-sick/30',
  EL: 'bg-earned-light text-earned-dark border-earned/30'
};

const ITEMS_PER_PAGE = 10;

export default function LeaveHistoryPage() {
  const { leaveRequests, cancelLeave } = useLeave();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRequest, setSelectedRequest] = useState(null);
  
  // Filter and search logic
  const filteredRequests = useMemo(() => {
    return leaveRequests.filter(request => {
      const matchesSearch = request.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
      const matchesType = typeFilter === 'all' || request.leaveType === typeFilter;
      
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [leaveRequests, searchQuery, statusFilter, typeFilter]);
  
  // Pagination
  const totalPages = Math.ceil(filteredRequests.length / ITEMS_PER_PAGE);
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  
  const handleCancelRequest = (requestId) => {
    cancelLeave(requestId);
    setSelectedRequest(null);
  };
  
  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setTypeFilter('all');
    setCurrentPage(1);
  };
  
  const hasActiveFilters = searchQuery || statusFilter !== 'all' || typeFilter !== 'all';
  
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
            <BreadcrumbPage>Leave History</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Leave History</h1>
          <p className="text-muted-foreground">View and manage your leave requests</p>
        </div>
        <Button asChild>
          <Link to="/leave/apply">
            <Plus className="h-4 w-4 mr-2" />
            Apply Leave
          </Link>
        </Button>
      </div>
      
      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by reason or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Leave Type Filter */}
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Leave Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {leaveTypes.map(type => (
                  <SelectItem key={type.id} value={type.id}>
                    {type.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {/* Status Filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Clear Filters */}
            {hasActiveFilters && (
              <Button variant="outline" onClick={clearFilters}>
                <X className="h-4 w-4 mr-2" />
                Clear
              </Button>
            )}
            
            {/* Export */}
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Table */}
      <Card>
        <CardContent className="p-0">
          {filteredRequests.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <FileText className="h-16 w-16 mb-4 opacity-20" />
              <p className="text-lg font-medium">No leave requests found</p>
              <p className="text-sm mb-4">
                {hasActiveFilters 
                  ? 'Try adjusting your filters' 
                  : 'Apply for leave to see your history here'}
              </p>
              {!hasActiveFilters && (
                <Button asChild>
                  <Link to="/leave/apply">
                    <Plus className="h-4 w-4 mr-2" />
                    Apply Leave
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-[100px]">Request ID</TableHead>
                    <TableHead>Leave Type</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead className="text-center">Days</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedRequests.map((request) => {
                    const status = statusConfig[request.status];
                    const StatusIcon = status.icon;
                    const leaveTypeConfig = leaveTypes.find(t => t.id === request.leaveType);
                    
                    return (
                      <TableRow 
                        key={request.id}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <TableCell className="font-mono text-sm text-muted-foreground">
                          {request.id}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline"
                            className={cn("font-medium", leaveTypeColors[request.leaveType])}
                          >
                            {leaveTypeConfig?.name}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">
                              {format(new Date(request.startDate), 'MMM d')} - {format(new Date(request.endDate), 'MMM d, yyyy')}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          {request.days}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline"
                            className={cn("gap-1", status.className)}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {format(new Date(request.appliedDate), 'MMM d, yyyy')}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedRequest(request)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {request.status === 'pending' && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive hover:text-destructive"
                                onClick={() => handleCancelRequest(request.id)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
        
        {/* Pagination */}
        {filteredRequests.length > ITEMS_PER_PAGE && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredRequests.length)} of {filteredRequests.length} requests
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="w-8"
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </Card>
      
      {/* Details Dialog */}
      <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Leave Request Details</DialogTitle>
            <DialogDescription>
              Request ID: {selectedRequest?.id}
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-4">
              {/* Status Badge */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge 
                  variant="outline"
                  className={cn("gap-1", statusConfig[selectedRequest.status].className)}
                >
                  {(() => {
                    const StatusIcon = statusConfig[selectedRequest.status].icon;
                    return <StatusIcon className="h-3 w-3" />;
                  })()}
                  {statusConfig[selectedRequest.status].label}
                </Badge>
              </div>
              
              {/* Leave Type */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Leave Type</span>
                <Badge 
                  variant="outline"
                  className={cn("font-medium", leaveTypeColors[selectedRequest.leaveType])}
                >
                  {leaveTypes.find(t => t.id === selectedRequest.leaveType)?.name}
                </Badge>
              </div>
              
              {/* Dates */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Dates</span>
                <span className="font-medium">
                  {format(new Date(selectedRequest.startDate), 'MMM d')} - {format(new Date(selectedRequest.endDate), 'MMM d, yyyy')}
                </span>
              </div>
              
              {/* Days */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Days</span>
                <span className="font-medium">{selectedRequest.days} day(s)</span>
              </div>
              
              {/* Applied Date */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Applied On</span>
                <span>{format(new Date(selectedRequest.appliedDate), 'MMM d, yyyy')}</span>
              </div>
              
              {/* Reason */}
              <div className="space-y-1">
                <span className="text-sm text-muted-foreground">Reason</span>
                <p className="p-3 bg-muted rounded-lg text-sm">
                  {selectedRequest.reason}
                </p>
              </div>
              
              {/* Approval/Rejection Info */}
              {selectedRequest.status === 'approved' && (
                <div className="p-3 bg-success-light rounded-lg">
                  <p className="text-sm text-success-dark">
                    <span className="font-medium">Approved by:</span> {selectedRequest.approvedBy}
                  </p>
                  <p className="text-sm text-success-dark">
                    <span className="font-medium">On:</span> {format(new Date(selectedRequest.approvedDate), 'MMM d, yyyy')}
                  </p>
                </div>
              )}
              
              {selectedRequest.status === 'rejected' && (
                <div className="p-3 bg-destructive-light rounded-lg">
                  <p className="text-sm text-destructive-dark">
                    <span className="font-medium">Rejected by:</span> {selectedRequest.rejectedBy}
                  </p>
                  <p className="text-sm text-destructive-dark mt-1">
                    <span className="font-medium">Reason:</span> {selectedRequest.rejectionReason}
                  </p>
                </div>
              )}
              
              {/* Balance Info */}
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm">
                  <span className="text-muted-foreground">Balance before:</span>{' '}
                  <span className="font-medium">{selectedRequest.balance?.before} days</span>
                </p>
                <p className="text-sm">
                  <span className="text-muted-foreground">Balance after:</span>{' '}
                  <span className="font-medium">{selectedRequest.balance?.after} days</span>
                </p>
              </div>
              
              {/* Actions */}
              {selectedRequest.status === 'pending' && (
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={() => handleCancelRequest(selectedRequest.id)}
                >
                  Cancel Request
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
