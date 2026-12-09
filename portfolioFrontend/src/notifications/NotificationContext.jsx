import { createContext, useCallback, useContext, useState } from 'react';

const NotificationContext = createContext(null);
let nextId = 1;

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const dismiss = useCallback((id) => {
    setNotifications((list) => list.filter((n) => n.id !== id));
  }, []);

  const notify = useCallback((message, type = 'success') => {
    const id = nextId++;
    setNotifications((list) => [...list, { id, message, type }]);
    setTimeout(() => dismiss(id), 6000);
  }, [dismiss]);

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <div className="toasts" aria-live="polite">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`alert alert-${n.type}`}
            role={n.type === 'error' ? 'alert' : 'status'}
          >
            <span>{n.message}</span>
            <button type="button" onClick={() => dismiss(n.id)} aria-label="Melding sluiten">
              ×
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotify() {
  return useContext(NotificationContext);
}