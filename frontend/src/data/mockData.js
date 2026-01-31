// Employee Directory Mock Data
export const employees = [
  {
    id: 'EMP001',
    name: 'John Doe',
    email: 'john.doe@company.com',
    phone: '+1 234 567 8900',
    department: 'Engineering',
    designation: 'Senior Developer',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2022-04-15',
    avatar: null,
    birthday: '1990-03-15',
    reportingManagerId: 'EMP010'
  },
  {
    id: 'EMP002',
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    phone: '+1 234 567 8901',
    department: 'Marketing',
    designation: 'Marketing Manager',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2021-06-20',
    avatar: null,
    birthday: '1988-07-22',
    reportingManagerId: 'DIR002'
  },
  {
    id: 'EMP003',
    name: 'Mike Johnson',
    email: 'mike.johnson@company.com',
    phone: '+1 234 567 8902',
    department: 'Finance',
    designation: 'Financial Analyst',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2023-01-10',
    avatar: null,
    birthday: '1992-11-08',
    reportingManagerId: 'EMP011'
  },
  {
    id: 'EMP004',
    name: 'Emily Davis',
    email: 'emily.davis@company.com',
    phone: '+1 234 567 8903',
    department: 'Engineering',
    designation: 'Software Engineer',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2023-03-01',
    avatar: null,
    birthday: '1995-02-14',
    reportingManagerId: 'EMP010'
  },
  {
    id: 'EMP005',
    name: 'Robert Wilson',
    email: 'robert.wilson@company.com',
    phone: '+1 234 567 8904',
    department: 'Sales',
    designation: 'Sales Executive',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2022-08-15',
    avatar: null,
    birthday: '1991-09-30',
    reportingManagerId: 'DIR003'
  },
  {
    id: 'EMP006',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@company.com',
    phone: '+1 234 567 8905',
    department: 'Engineering',
    designation: 'QA Engineer',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2022-11-01',
    avatar: null,
    birthday: '1993-05-18',
    reportingManagerId: 'EMP010'
  },
  {
    id: 'EMP007',
    name: 'David Martinez',
    email: 'david.martinez@company.com',
    phone: '+1 234 567 8906',
    department: 'Product',
    designation: 'Product Manager',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2021-09-15',
    avatar: null,
    birthday: '1987-12-05',
    reportingManagerId: 'DIR001'
  },
  {
    id: 'EMP008',
    name: 'Anna Thompson',
    email: 'anna.thompson@company.com',
    phone: '+1 234 567 8907',
    department: 'Design',
    designation: 'UI/UX Designer',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2023-02-20',
    avatar: null,
    birthday: '1994-08-12',
    reportingManagerId: 'EMP007'
  },
  {
    id: 'EMP009',
    name: 'James Brown',
    email: 'james.brown@company.com',
    phone: '+1 234 567 8908',
    department: 'Engineering',
    designation: 'DevOps Engineer',
    status: 'inactive',
    role: 'employee',
    dateOfJoining: '2021-04-10',
    avatar: null,
    birthday: '1989-04-25',
    reportingManagerId: 'EMP010'
  },
  {
    id: 'EMP010',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@company.com',
    phone: '+1 234 567 8909',
    department: 'Engineering',
    designation: 'Engineering Manager',
    status: 'active',
    role: 'employee',
    dateOfJoining: '2019-06-01',
    avatar: null,
    birthday: '1985-06-20',
    reportingManagerId: 'DIR001'
  },
  {
    id: 'HR001',
    name: 'Sarah Johnson',
    email: 'sarah.hr@company.com',
    phone: '+1 234 567 8910',
    department: 'Human Resources',
    designation: 'HR Manager',
    status: 'active',
    role: 'hr',
    dateOfJoining: '2020-01-10',
    avatar: null,
    birthday: '1986-10-15',
    reportingManagerId: 'DIR001'
  }
];

// Holidays Mock Data
export const holidays = [
  { id: 'H001', name: 'New Year\'s Day', date: '2025-01-01', type: 'national', description: 'Celebration of the new year' },
  { id: 'H002', name: 'Republic Day', date: '2025-01-26', type: 'national', description: 'National holiday' },
  { id: 'H003', name: 'Holi', date: '2025-03-14', type: 'national', description: 'Festival of colors' },
  { id: 'H004', name: 'Good Friday', date: '2025-04-18', type: 'national', description: 'Christian holiday' },
  { id: 'H005', name: 'Independence Day', date: '2025-08-15', type: 'national', description: 'National Independence Day' },
  { id: 'H006', name: 'Gandhi Jayanti', date: '2025-10-02', type: 'national', description: 'Birthday of Mahatma Gandhi' },
  { id: 'H007', name: 'Diwali', date: '2025-10-20', type: 'national', description: 'Festival of lights' },
  { id: 'H008', name: 'Christmas', date: '2025-12-25', type: 'national', description: 'Christmas Day' },
  { id: 'H009', name: 'Company Foundation Day', date: '2025-02-15', type: 'optional', description: 'Celebration of company founding' },
  { id: 'H010', name: 'Local Festival', date: '2025-04-10', type: 'regional', description: 'Regional festival celebration' }
];

// Events Mock Data
export const events = [
  { 
    id: 'E001', 
    name: 'Quarterly All Hands', 
    date: '2025-01-25', 
    time: '10:00 AM', 
    location: 'Main Auditorium',
    description: 'Company-wide quarterly meeting with leadership updates'
  },
  { 
    id: 'E002', 
    name: 'Team Building Activity', 
    date: '2025-02-05', 
    time: '2:00 PM', 
    location: 'Recreation Center',
    description: 'Fun team building games and activities'
  },
  { 
    id: 'E003', 
    name: 'Tech Talk: AI in 2025', 
    date: '2025-02-10', 
    time: '3:00 PM', 
    location: 'Conference Room A',
    description: 'Technical session on emerging AI technologies'
  },
  { 
    id: 'E004', 
    name: 'HR Policy Update Session', 
    date: '2025-02-15', 
    time: '11:00 AM', 
    location: 'Training Room',
    description: 'Updates to company HR policies and Q&A'
  },
  { 
    id: 'E005', 
    name: 'Annual Wellness Week', 
    date: '2025-03-03', 
    time: 'All Day', 
    location: 'Various',
    description: 'Week-long wellness activities including yoga and health checks'
  }
];

// Departments
export const departments = [
  'Engineering',
  'Marketing',
  'Finance',
  'Sales',
  'Human Resources',
  'Product',
  'Design',
  'Operations'
];

// Leave Types
export const leaveTypes = [
  { id: 'CL', name: 'Casual Leave', color: 'casual', description: 'For personal work and short breaks' },
  { id: 'SL', name: 'Sick Leave', color: 'sick', description: 'For health-related absences' },
  { id: 'EL', name: 'Earned Leave', color: 'earned', description: 'Annual vacation leave that accrues over time' }
];

// Notifications Mock Data
export const notifications = [
  {
    id: 'N001',
    type: 'leave_approved',
    title: 'Leave Approved',
    message: 'Your Sick Leave request for Jan 5-6 has been approved',
    timestamp: '2025-01-04T14:30:00',
    read: false
  },
  {
    id: 'N002',
    type: 'el_accrued',
    title: 'EL Accrued',
    message: 'You have earned 1.5 days of Earned Leave for January',
    timestamp: '2025-01-01T00:00:00',
    read: true
  },
  {
    id: 'N003',
    type: 'holiday_reminder',
    title: 'Upcoming Holiday',
    message: 'Republic Day holiday on January 26, 2025',
    timestamp: '2025-01-20T09:00:00',
    read: false
  },
  {
    id: 'N004',
    type: 'event_reminder',
    title: 'Event Reminder',
    message: 'Quarterly All Hands meeting tomorrow at 10:00 AM',
    timestamp: '2025-01-24T09:00:00',
    read: false
  },
  {
    id: 'N005',
    type: 'leave_pending',
    title: 'Leave Request Pending',
    message: 'Your Casual Leave request is awaiting approval',
    timestamp: '2025-01-15T10:00:00',
    read: true
  }
];

// HR Dashboard Stats
export const hrStats = {
  totalEmployees: 48,
  pendingApprovals: 4,
  newJoiners: 3,
  employeesOnLeave: 5
};

// Get upcoming birthdays (next 30 days)
export const getUpcomingBirthdays = () => {
  const today = new Date();
  const thirtyDaysLater = new Date(today);
  thirtyDaysLater.setDate(today.getDate() + 30);
  
  return employees.filter(emp => {
    if (!emp.birthday || emp.status !== 'active') return false;
    const birthday = new Date(emp.birthday);
    const thisYearBirthday = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate());
    
    // If birthday has passed this year, check next year
    if (thisYearBirthday < today) {
      thisYearBirthday.setFullYear(today.getFullYear() + 1);
    }
    
    return thisYearBirthday >= today && thisYearBirthday <= thirtyDaysLater;
  }).map(emp => ({
    ...emp,
    upcomingBirthday: (() => {
      const birthday = new Date(emp.birthday);
      const thisYearBirthday = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate());
      if (thisYearBirthday < today) {
        thisYearBirthday.setFullYear(today.getFullYear() + 1);
      }
      return thisYearBirthday.toISOString().split('T')[0];
    })()
  })).sort((a, b) => new Date(a.upcomingBirthday) - new Date(b.upcomingBirthday));
};

// Get upcoming holidays (next 60 days)
export const getUpcomingHolidays = () => {
  const today = new Date();
  const sixtyDaysLater = new Date(today);
  sixtyDaysLater.setDate(today.getDate() + 60);
  
  return holidays.filter(h => {
    const holidayDate = new Date(h.date);
    return holidayDate >= today && holidayDate <= sixtyDaysLater;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));
};

// Get upcoming events (next 30 days)
export const getUpcomingEvents = () => {
  const today = new Date();
  const thirtyDaysLater = new Date(today);
  thirtyDaysLater.setDate(today.getDate() + 30);
  
  return events.filter(e => {
    const eventDate = new Date(e.date);
    return eventDate >= today && eventDate <= thirtyDaysLater;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));
};
