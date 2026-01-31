import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo accounts
const DEMO_ACCOUNTS = {
  employee: {
    id: 'EMP001',
    email: 'john.doe@company.com',
    password: 'password123',
    name: 'John Doe',
    role: 'employee',
    department: 'Engineering',
    designation: 'Senior Developer',
    avatar: null,
    phone: '+1 234 567 8900',
    address: '123 Main Street, City, State 12345',
    emergencyContact: '+1 234 567 8901',
    dateOfJoining: '2022-04-15',
    reportingManager: {
      id: 'EMP010',
      name: 'Sarah Wilson',
      designation: 'Engineering Manager',
      email: 'sarah.wilson@company.com'
    }
  },
  hr: {
    id: 'HR001',
    email: 'sarah.hr@company.com',
    password: 'hrpassword123',
    name: 'Sarah Johnson',
    role: 'hr',
    department: 'Human Resources',
    designation: 'HR Manager',
    avatar: null,
    phone: '+1 234 567 8902',
    address: '456 Corporate Ave, City, State 12345',
    emergencyContact: '+1 234 567 8903',
    dateOfJoining: '2020-01-10',
    reportingManager: {
      id: 'DIR001',
      name: 'Michael Brown',
      designation: 'Director of Operations',
      email: 'michael.brown@company.com'
    }
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth on mount
    const storedUser = localStorage.getItem('hrms_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Check against demo accounts
    const account = Object.values(DEMO_ACCOUNTS).find(
      acc => acc.email === email && acc.password === password
    );
    
    if (account) {
      const userData = { ...account };
      delete userData.password;
      setUser(userData);
      localStorage.setItem('hrms_user', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hrms_user');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('hrms_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      updateProfile,
      isLoading,
      isAuthenticated: !!user,
      isHR: user?.role === 'hr'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { DEMO_ACCOUNTS };
