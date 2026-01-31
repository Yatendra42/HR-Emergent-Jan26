import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const LeaveContext = createContext(null);

// Initial leave balances
const INITIAL_BALANCES = {
  CL: { total: 10, used: 3, remaining: 7 },
  SL: { total: 14, used: 2, remaining: 12 },
  EL: { total: 15, used: 5, remaining: 10 }
};

// Mock leave requests
const INITIAL_LEAVE_REQUESTS = [
  {
    id: 'LR001',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    department: 'Engineering',
    leaveType: 'CL',
    startDate: '2025-01-20',
    endDate: '2025-01-22',
    days: 3,
    reason: 'Family function and personal commitments',
    status: 'pending',
    appliedDate: '2025-01-15',
    balance: { before: 10, after: 7 }
  },
  {
    id: 'LR002',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    department: 'Engineering',
    leaveType: 'SL',
    startDate: '2025-01-05',
    endDate: '2025-01-06',
    days: 2,
    reason: 'Not feeling well, need rest',
    status: 'approved',
    appliedDate: '2025-01-04',
    approvedBy: 'Sarah Johnson',
    approvedDate: '2025-01-04',
    balance: { before: 14, after: 12 }
  },
  {
    id: 'LR003',
    employeeId: 'EMP002',
    employeeName: 'Jane Smith',
    department: 'Marketing',
    leaveType: 'EL',
    startDate: '2025-02-10',
    endDate: '2025-02-14',
    days: 5,
    reason: 'Annual vacation trip',
    status: 'pending',
    appliedDate: '2025-01-18',
    balance: { before: 12, after: 7 }
  },
  {
    id: 'LR004',
    employeeId: 'EMP003',
    employeeName: 'Mike Johnson',
    department: 'Finance',
    leaveType: 'CL',
    startDate: '2025-01-25',
    endDate: '2025-01-25',
    days: 1,
    reason: 'Doctor appointment',
    status: 'pending',
    appliedDate: '2025-01-19',
    balance: { before: 8, after: 7 }
  },
  {
    id: 'LR005',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    department: 'Engineering',
    leaveType: 'EL',
    startDate: '2024-12-25',
    endDate: '2024-12-27',
    days: 3,
    reason: 'Christmas holidays',
    status: 'approved',
    appliedDate: '2024-12-15',
    approvedBy: 'Sarah Johnson',
    approvedDate: '2024-12-16',
    balance: { before: 18, after: 15 }
  },
  {
    id: 'LR006',
    employeeId: 'EMP004',
    employeeName: 'Emily Davis',
    department: 'Engineering',
    leaveType: 'SL',
    startDate: '2025-01-28',
    endDate: '2025-01-29',
    days: 2,
    reason: 'Medical procedure recovery',
    status: 'pending',
    appliedDate: '2025-01-20',
    balance: { before: 14, after: 12 }
  },
  {
    id: 'LR007',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    department: 'Engineering',
    leaveType: 'CL',
    startDate: '2024-11-15',
    endDate: '2024-11-15',
    days: 1,
    reason: 'Personal work',
    status: 'rejected',
    appliedDate: '2024-11-10',
    rejectedBy: 'Sarah Johnson',
    rejectedDate: '2024-11-11',
    rejectionReason: 'Critical project deadline. Please reschedule.',
    balance: { before: 10, after: 10 }
  }
];

export const LeaveProvider = ({ children }) => {
  const { user } = useAuth();
  
  const [leaveBalances, setLeaveBalances] = useState(() => {
    const stored = localStorage.getItem('hrms_leave_balances');
    return stored ? JSON.parse(stored) : { EMP001: INITIAL_BALANCES };
  });
  
  const [leaveRequests, setLeaveRequests] = useState(() => {
    const stored = localStorage.getItem('hrms_leave_requests');
    return stored ? JSON.parse(stored) : INITIAL_LEAVE_REQUESTS;
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('hrms_leave_balances', JSON.stringify(leaveBalances));
  }, [leaveBalances]);

  useEffect(() => {
    localStorage.setItem('hrms_leave_requests', JSON.stringify(leaveRequests));
  }, [leaveRequests]);

  // Get current user's leave balance
  const getUserBalance = () => {
    if (!user) return INITIAL_BALANCES;
    return leaveBalances[user.id] || INITIAL_BALANCES;
  };

  // Get current user's leave requests
  const getUserRequests = () => {
    if (!user) return [];
    return leaveRequests.filter(req => req.employeeId === user.id);
  };

  // Get all pending requests (for HR)
  const getPendingRequests = () => {
    return leaveRequests.filter(req => req.status === 'pending');
  };

  // Get all requests (for HR)
  const getAllRequests = () => {
    return leaveRequests;
  };

  // Apply for leave
  const applyLeave = (leaveData) => {
    const newRequest = {
      id: `LR${String(leaveRequests.length + 1).padStart(3, '0')}`,
      employeeId: user.id,
      employeeName: user.name,
      department: user.department,
      ...leaveData,
      status: 'pending',
      appliedDate: new Date().toISOString().split('T')[0],
      balance: {
        before: getUserBalance()[leaveData.leaveType].remaining,
        after: getUserBalance()[leaveData.leaveType].remaining - leaveData.days
      }
    };
    
    setLeaveRequests(prev => [newRequest, ...prev]);
    return newRequest;
  };

  // Approve leave (HR only)
  const approveLeave = (requestId, approverName) => {
    setLeaveRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        // Update the employee's leave balance
        const empId = req.employeeId;
        const leaveType = req.leaveType;
        
        setLeaveBalances(prevBalances => ({
          ...prevBalances,
          [empId]: {
            ...prevBalances[empId],
            [leaveType]: {
              ...prevBalances[empId]?.[leaveType] || INITIAL_BALANCES[leaveType],
              used: (prevBalances[empId]?.[leaveType]?.used || INITIAL_BALANCES[leaveType].used) + req.days,
              remaining: (prevBalances[empId]?.[leaveType]?.remaining || INITIAL_BALANCES[leaveType].remaining) - req.days
            }
          }
        }));
        
        return {
          ...req,
          status: 'approved',
          approvedBy: approverName,
          approvedDate: new Date().toISOString().split('T')[0]
        };
      }
      return req;
    }));
  };

  // Reject leave (HR only)
  const rejectLeave = (requestId, rejectorName, reason) => {
    setLeaveRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          status: 'rejected',
          rejectedBy: rejectorName,
          rejectedDate: new Date().toISOString().split('T')[0],
          rejectionReason: reason
        };
      }
      return req;
    }));
  };

  // Cancel leave request
  const cancelLeave = (requestId) => {
    setLeaveRequests(prev => prev.map(req => {
      if (req.id === requestId && req.status === 'pending') {
        return { ...req, status: 'cancelled' };
      }
      return req;
    }));
  };

  return (
    <LeaveContext.Provider value={{
      leaveBalances: getUserBalance(),
      leaveRequests: getUserRequests(),
      allRequests: getAllRequests(),
      pendingRequests: getPendingRequests(),
      applyLeave,
      approveLeave,
      rejectLeave,
      cancelLeave
    }}>
      {children}
    </LeaveContext.Provider>
  );
};

export const useLeave = () => {
  const context = useContext(LeaveContext);
  if (!context) {
    throw new Error('useLeave must be used within a LeaveProvider');
  }
  return context;
};
