import { useState } from 'react';
import { format, formatDistanceToNow } from 'date-fns';
import { 
  X, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TrendingUp, 
  Info, 
  Calendar,
  Bell,
  Check,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { notifications as initialNotifications } from '@/data/mockData';

const notificationIcons = {
  leave_approved: { icon: CheckCircle, color: 'text-success bg-success-light' },
  leave_rejected: { icon: XCircle, color: 'text-destructive bg-destructive-light' },
  leave_pending: { icon: Clock, color: 'text-warning bg-warning-light' },
  el_accrued: { icon: TrendingUp, color: 'text-info bg-info-light' },
  holiday_reminder: { icon: Calendar, color: 'text-destructive bg-destructive-light' },
  event_reminder: { icon: Calendar, color: 'text-casual bg-casual-light' },
  general: { icon: Info, color: 'text-info bg-info-light' }
};

export const NotificationsPanel = ({ onClose }) => {
  const [notifications, setNotifications] = useState(initialNotifications);
  
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };
  
  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };
  
  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <div className="absolute right-0 top-full mt-2 w-96 bg-card border border-border rounded-xl shadow-xl animate-fade-in-up z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={markAllAsRead}
              className="text-xs text-primary hover:text-primary"
            >
              Mark all as read
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      {/* Notifications list */}
      <ScrollArea className="max-h-[400px]">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <Bell className="h-12 w-12 mb-4 opacity-20" />
            <p className="font-medium">No notifications</p>
            <p className="text-sm">You're all caught up!</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {notifications.map((notification) => {
              const config = notificationIcons[notification.type] || notificationIcons.general;
              const Icon = config.icon;
              
              return (
                <div
                  key={notification.id}
                  className={cn(
                    "flex gap-3 p-4 hover:bg-muted/50 transition-colors group relative",
                    !notification.read && "bg-primary/5"
                  )}
                >
                  {/* Unread indicator */}
                  {!notification.read && (
                    <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full" />
                  )}
                  
                  {/* Icon */}
                  <div className={cn(
                    "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
                    config.color
                  )}>
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{notification.title}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                    </p>
                  </div>
                  
                  {/* Actions (visible on hover) */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </ScrollArea>
      
      {/* Footer */}
      {notifications.length > 0 && (
        <div className="p-3 border-t border-border">
          <Button variant="ghost" className="w-full text-primary hover:text-primary text-sm">
            View All Notifications
          </Button>
        </div>
      )}
    </div>
  );
};
