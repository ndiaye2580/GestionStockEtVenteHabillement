import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const Notification = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  const config = {
    success: { icon: CheckCircle, color: 'bg-green-500' },
    error: { icon: XCircle, color: 'bg-red-500' },
    warning: { icon: AlertCircle, color: 'bg-yellow-500' },
    info: { icon: AlertCircle, color: 'bg-blue-500' }
  };

  const { icon: Icon, color } = config[type] || config.info;

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-down">
      <div className={`${color} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2`}>
        <Icon size={18} />
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Notification;