import { useState } from 'react';
import { format } from 'date-fns';
import { User, Mail, Phone, MapPin, Calendar, Building, Briefcase, Camera, Save } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLeave } from '@/context/LeaveContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { toast } from 'sonner';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { leaveBalances } = useLeave();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    phone: user?.phone || '',
    address: user?.address || '',
    emergencyContact: user?.emergencyContact || '',
    showBirthday: true
  });
  
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };
  
  const colorClasses = {
    CL: { text: 'text-casual', progress: 'bg-casual' },
    SL: { text: 'text-sick', progress: 'bg-sick' },
    EL: { text: 'text-earned', progress: 'bg-earned' }
  };
  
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
            <BreadcrumbPage>My Profile</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">View and manage your personal information</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Summary Card */}
        <Card className="lg:row-span-2">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <Avatar className="h-32 w-32 border-4 border-background shadow-lg">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary text-3xl">
                    {getInitials(user?.name)}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  size="icon" 
                  variant="outline"
                  className="absolute bottom-0 right-0 h-8 w-8 rounded-full"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              
              <h2 className="text-xl font-semibold mt-4">{user?.name}</h2>
              <p className="text-muted-foreground">{user?.id}</p>
              
              <div className="flex flex-col gap-1 mt-2">
                <Badge variant="outline">{user?.department}</Badge>
                <p className="text-sm text-muted-foreground">{user?.designation}</p>
              </div>
              
              {/* Reporting Manager */}
              {user?.reportingManager && (
                <div className="w-full mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Reports To</p>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm">
                        {getInitials(user.reportingManager.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left">
                      <p className="text-sm font-medium">{user.reportingManager.name}</p>
                      <p className="text-xs text-muted-foreground">{user.reportingManager.designation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        
        {/* Details Tabs */}
        <div className="lg:col-span-2">
          <Card>
            <Tabs defaultValue="personal" className="w-full">
              <CardHeader className="pb-0">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="personal">Personal Info</TabsTrigger>
                  <TabsTrigger value="employment">Employment</TabsTrigger>
                  <TabsTrigger value="leave">Leave Summary</TabsTrigger>
                </TabsList>
              </CardHeader>
              
              <CardContent className="pt-6">
                {/* Personal Information Tab */}
                <TabsContent value="personal" className="mt-0 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">Personal Information</h3>
                      <p className="text-sm text-muted-foreground">Update your personal details</p>
                    </div>
                    {!isEditing ? (
                      <Button onClick={() => setIsEditing(true)}>
                        Edit Profile
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button variant="outline" onClick={() => setIsEditing(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleSave}>
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label>Full Name</Label>
                      <Input value={user?.name || ''} disabled className="bg-muted/50" />
                    </div>
                    
                    <div className="grid gap-2">
                      <Label>Email</Label>
                      <Input value={user?.email || ''} disabled className="bg-muted/50" />
                    </div>
                    
                    <div className="grid gap-2">
                      <Label>Phone Number</Label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={!isEditing}
                        className={!isEditing ? 'bg-muted/50' : ''}
                      />
                    </div>
                    
                    <div className="grid gap-2">
                      <Label>Address</Label>
                      <Textarea
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        disabled={!isEditing}
                        className={cn("resize-none", !isEditing && 'bg-muted/50')}
                        rows={2}
                      />
                    </div>
                    
                    <div className="grid gap-2">
                      <Label>Emergency Contact</Label>
                      <Input
                        value={formData.emergencyContact}
                        onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                        disabled={!isEditing}
                        className={!isEditing ? 'bg-muted/50' : ''}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <Label>Show Birthday</Label>
                        <p className="text-xs text-muted-foreground">Display your birthday to colleagues</p>
                      </div>
                      <Switch
                        checked={formData.showBirthday}
                        onCheckedChange={(checked) => setFormData({ ...formData, showBirthday: checked })}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </TabsContent>
                
                {/* Employment Details Tab */}
                <TabsContent value="employment" className="mt-0 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold">Employment Details</h3>
                    <p className="text-sm text-muted-foreground">Your job information (read-only)</p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <User className="h-4 w-4" />
                        <span className="text-sm">Employee ID</span>
                      </div>
                      <p className="font-medium">{user?.id}</p>
                    </div>
                    
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Building className="h-4 w-4" />
                        <span className="text-sm">Department</span>
                      </div>
                      <p className="font-medium">{user?.department}</p>
                    </div>
                    
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Briefcase className="h-4 w-4" />
                        <span className="text-sm">Designation</span>
                      </div>
                      <p className="font-medium">{user?.designation}</p>
                    </div>
                    
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">Date of Joining</span>
                      </div>
                      <p className="font-medium">
                        {user?.dateOfJoining ? format(new Date(user.dateOfJoining), 'MMMM d, yyyy') : 'N/A'}
                      </p>
                    </div>
                    
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <span className="text-sm">Employment Status</span>
                      </div>
                      <Badge className="bg-success/10 text-success border-success/30">Active</Badge>
                    </div>
                    
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <span className="text-sm">Role</span>
                      </div>
                      <Badge variant="outline" className="capitalize">{user?.role}</Badge>
                    </div>
                  </div>
                </TabsContent>
                
                {/* Leave Summary Tab */}
                <TabsContent value="leave" className="mt-0 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">Leave Summary</h3>
                      <p className="text-sm text-muted-foreground">Your leave balance for 2025-26 cycle</p>
                    </div>
                    <Badge variant="outline">2025-26 Cycle</Badge>
                  </div>
                  
                  <div className="grid gap-4">
                    {leaveTypes.map((type) => {
                      const balance = leaveBalances[type.id];
                      const percentage = (balance.used / balance.total) * 100;
                      const colors = colorClasses[type.id];
                      
                      return (
                        <div key={type.id} className="p-4 bg-muted/30 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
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
                              <span>Remaining: {balance.remaining}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button variant="outline" className="flex-1" asChild>
                      <a href="/leave/history">View Leave History</a>
                    </Button>
                    <Button className="flex-1" asChild>
                      <a href="/leave/apply">Apply for Leave</a>
                    </Button>
                  </div>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}
