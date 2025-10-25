import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';

// --- Types and Interfaces ---
export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface NotificationContextType {
  addNotification: (message: string, type: Notification['type']) => void;
}

// --- Context Definition ---
const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

// --- Provider Component ---
export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((message: string, type: Notification['type']) => {
    const newNotification: Notification = {
      id: Date.now(),
      message,
      type,
    };
    setNotifications(prev => [...prev, newNotification]);
  }, []);

  const removeNotification = useCallback((id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ addNotification }}>
      {children}
      <NotificationContainer notifications={notifications} onDismiss={removeNotification} />
    </NotificationContext.Provider>
  );
};

// --- Custom Hook ---
export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

// --- Sub-components for Rendering Notifications ---

const NotificationContainer: React.FC<{ notifications: Notification[], onDismiss: (id: number) => void }> = ({ notifications, onDismiss }) => (
  <div className="fixed top-20 right-4 z-[100] w-full max-w-sm space-y-3">
    {notifications.map(notification => (
      <NotificationComponent
        key={notification.id}
        notification={notification}
        onDismiss={onDismiss}
      />
    ))}
  </div>
);

const NotificationComponent: React.FC<{ notification: Notification; onDismiss: (id: number) => void }> = ({ notification, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(notification.id);
    }, 5000); // Auto-dismiss after 5 seconds

    return () => clearTimeout(timer);
  }, [notification.id, onDismiss]);

  const baseClasses = 'relative w-full p-4 pr-12 text-white rounded-lg shadow-2xl flex items-center animate-fade-in-right';
  
  const typeStyles = {
    success: { bg: 'bg-primary', icon: <SuccessIcon /> },
    error: { bg: 'bg-red-600', icon: <ErrorIcon /> },
    info: { bg: 'bg-blue-500', icon: <InfoIcon /> },
  };
  
  // Basic fade-in animation
  // Add this to your index.html style block or a CSS file if you prefer
  if (!document.getElementById('anim-style')) {
    const style = document.createElement('style');
    style.id = 'anim-style';
    style.innerHTML = `
      @keyframes fade-in-right {
        from { opacity: 0; transform: translateX(100%); }
        to { opacity: 1; transform: translateX(0); }
      }
      .animate-fade-in-right { animation: fade-in-right 0.3s ease-out forwards; }
    `;
    document.head.appendChild(style);
  }

  return (
    <div className={`${baseClasses} ${typeStyles[notification.type].bg}`}>
      <div className="mr-3">{typeStyles[notification.type].icon}</div>
      <span>{notification.message}</span>
      <button
        onClick={() => onDismiss(notification.id)}
        className="absolute top-1/2 right-3 -translate-y-1/2 text-white/80 hover:text-white"
        aria-label="Dismiss"
      >
        <CloseIcon />
      </button>
    </div>
  );
};


// --- SVG Icons ---
const SuccessIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const ErrorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);