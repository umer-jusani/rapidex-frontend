import React, { createContext, useContext, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toastConfig, setToastConfig] = useState({
    duration: 4000,
    position: 'top-right',
  });

  const showToast = (message, type = 'success', options = {}) => {
    const config = {
      duration: options.duration || toastConfig.duration,
      position: options.position || toastConfig.position,
      ...options,
    };

    switch (type) {
      case 'success':
        toast.success(message, {
          ...config,
          style: {
            background: '#dcfce7',
            color: '#166534',
          },
        });
        break;
      case 'error':
        toast.error(message, {
          ...config,
          style: {
            background: '#fecaca',
            color: '#991b1b',
          },
        });
        break;
      case 'warning':
        toast(message, {
          ...config,
          icon: '⚠️',
          style: {
            background: '#fef3c7',
            color: '#92400e',
          },
        });
        break;
      case 'info':
        toast(message, {
          ...config,
          icon: 'ℹ️',
          style: {
            background: '#dbeafe',
            color: '#1e40af',
          },
        });
        break;
      case 'loading':
        return toast.loading(message, config);
      default:
        toast(message, config);
    }
  };

  const dismissToast = (toastId) => {
    toast.dismiss(toastId);
  };

  const dismissAllToasts = () => {
    toast.dismiss();
  };

  const updateToastConfig = (newConfig) => {
    setToastConfig(prev => ({ ...prev, ...newConfig }));
  };

  const value = {
    showToast,
    dismissToast,
    dismissAllToasts,
    updateToastConfig,
    toastConfig,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toaster
        position={toastConfig.position}
        toastOptions={{
          duration: toastConfig.duration,
          style: {
            zIndex: 9999,
          },
          success: {
            duration: 4000,
            style: {
              background: '#dcfce7',
              color: '#166534',
            },
            iconTheme: {
              primary: '#166534',
              secondary: '#dcfce7',
            },
          },
          error: {
            duration: 5000,
            style: {
              background: '#fecaca',
              color: '#991b1b',
            },
            iconTheme: {
              primary: '#991b1b',
              secondary: '#fecaca',
            },
          },
        }}
        containerStyle={{
          zIndex: 9999,
        }}
      />
    </ToastContext.Provider>
  );
}; 