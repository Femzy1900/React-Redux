// src/hooks/useAuth.js
import { useSelector } from 'react-redux';

export const useAuth = () => {  
  const auth = useSelector((state) => state.auth);
  
  return {
    user: auth.user,
    token: auth.token,
    isAuthenticated: auth.isAuthenticated,
    loading: auth.loading,
    error: auth.error,
  };
};

// src/hooks/useAccounts.js
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchAccounts } from '../store/slices/accountsSlice';

export const useAccounts = (autoFetch = true) => {
  const dispatch = useDispatch();
  const accounts = useSelector((state) => state.accounts);

  useEffect(() => {
    if (autoFetch && accounts.accounts.length === 0) {
      dispatch(fetchAccounts());
    }
  }, [dispatch, autoFetch, accounts.accounts.length]);

  return {
    accounts: accounts.accounts,
    loading: accounts.loading,
    error: accounts.error,
    pagination: accounts.pagination,
  };
};

// src/hooks/useNotifications.js
import { useSelector, useDispatch } from 'react-redux';
import { markAsRead, markAllAsRead, clearNotifications } from '../store/slices/notificationsSlice';

export const useNotifications = () => {
  const dispatch = useDispatch();
  const { notifications, unreadCount } = useSelector((state) => state.notifications);

  const markRead = (id) => dispatch(markAsRead(id));
  const markAllRead = () => dispatch(markAllAsRead());
  const clear = () => dispatch(clearNotifications());

  return {
    notifications,
    unreadCount,
    markRead,
    markAllRead,
    clear,
  };
};