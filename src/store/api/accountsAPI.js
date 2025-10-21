// src/store/api/accountsAPI.js
import apiClient from './config';

export const accountsAPI = {
  getAccounts: (filters) => {
    return apiClient.get('/accounts', { params: filters });
  },

  getAccountById: (id) => {
    return apiClient.get(`/accounts/${id}`);
  },

  createAccount: (accountData) => {
    return apiClient.post('/accounts', accountData);
  },

  updateAccount: (id, data) => {
    return apiClient.put(`/accounts/${id}`, data);
  },

  deleteAccount: (id) => {
    return apiClient.delete(`/accounts/${id}`);
  },

  getAccountStats: (id) => {
    return apiClient.get(`/accounts/${id}/stats`);
  },
};