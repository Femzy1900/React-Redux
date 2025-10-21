// src/store/slices/userSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../api/config';

export const fetchUserProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/user/profile');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  'user/updateProfile',
  async (data, { rejectWithValue }) => {
    try {
      const response = await apiClient.put('/user/profile', data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      });
  },
});

export const { clearError } = userSlice.actions;
export default userSlice.reducer;

// src/store/slices/billingSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../api/config';

export const fetchTransactions = createAsyncThunk(
  'billing/fetchTransactions',
  async (filters, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/billing/transactions', { params: filters });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const fetchBalance = createAsyncThunk(
  'billing/fetchBalance',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/billing/balance');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const billingSlice = createSlice({
  name: 'billing',
  initialState: {
    transactions: [],
    balance: 0,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.transactions = action.payload;
      })
      .addCase(fetchBalance.fulfilled, (state, action) => {
        state.balance = action.payload.balance;
      });
  },
});

export const { clearError: clearBillingError } = billingSlice.actions;
export default billingSlice.reducer;

// src/store/slices/integrationsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../api/config';

export const fetchIntegrations = createAsyncThunk(
  'integrations/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/integrations');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const integrationsSlice = createSlice({
  name: 'integrations',
  initialState: {
    integrations: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchIntegrations.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchIntegrations.fulfilled, (state, action) => {
        state.loading = false;
        state.integrations = action.payload;
      });
  },
});

export default integrationsSlice.reducer;

// src/store/slices/agencySlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../api/config';

export const fetchAgencySettings = createAsyncThunk(
  'agency/fetchSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/agency/settings');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const updateAgencySettings = createAsyncThunk(
  'agency/updateSettings',
  async (settings, { rejectWithValue }) => {
    try {
      const response = await apiClient.put('/agency/settings', settings);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const agencySlice = createSlice({
  name: 'agency',
  initialState: {
    settings: null,
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAgencySettings.fulfilled, (state, action) => {
        state.settings = action.payload;
      })
      .addCase(updateAgencySettings.fulfilled, (state, action) => {
        state.settings = action.payload;
      });
  },
});

export default agencySlice.reducer;

// src/store/slices/notificationsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    notifications: [],
    unreadCount: 0,
  },
  reducers: {
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
      state.unreadCount += 1;
    },
    markAsRead: (state, action) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount -= 1;
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach(n => n.read = true);
      state.unreadCount = 0;
    },
    clearNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },
  },
});

export const { addNotification, markAsRead, markAllAsRead, clearNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer;