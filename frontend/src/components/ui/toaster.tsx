'use client';
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import Notification, { NotificationType, NotificationPosition } from './toast';

interface Toast {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  showIcon?: boolean;
  duration?: number;
  position?: NotificationPosition;
}

interface ToastContextType {
  showToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
  defaultPosition?: NotificationPosition;
  maxToasts?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ 
  children, 
  defaultPosition = 'top-right',
  maxToasts = 3 
}) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast = { ...toast, id, position: toast.position || defaultPosition };
    
    setToasts((prev) => {
      const updated = [...prev, newToast];
      // Keep only the last maxToasts toasts
      return updated.slice(-maxToasts);
    });
  }, [maxToasts, defaultPosition]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  // Position classes
  const positionClasses: Record<NotificationPosition, string> = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
  };

  // Group toasts by position
  const toastsByPosition = toasts.reduce((acc, toast) => {
    const pos = toast.position || defaultPosition;
    if (!acc[pos]) {
      acc[pos] = [];
    }
    acc[pos].push(toast);
    return acc;
  }, {} as Record<NotificationPosition, Toast[]>);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      {Object.entries(toastsByPosition).map(([position, positionToasts]) => (
        <div 
          key={position}
          className={`fixed ${positionClasses[position as NotificationPosition]} z-50 flex flex-col gap-2 pointer-events-none`}
        >
          <AnimatePresence>
            {positionToasts.map((toast) => (
              <div key={toast.id} className="pointer-events-auto">
                <Notification
                  type={toast.type}
                  title={toast.title}
                  message={toast.message}
                  showIcon={toast.showIcon}
                  duration={toast.duration}
                  onClose={() => removeToast(toast.id)}
                />
              </div>
            ))}
          </AnimatePresence>
        </div>
      ))}
    </ToastContext.Provider>
  );
};
