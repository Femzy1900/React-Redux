// src/pages/SubAccounts.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Plus, Folder, Trash2, Users, Link } from "lucide-react";
import { fetchAccounts, deleteAccount, setFilters } from "../store/slices/accountsSlice";

function SubAccounts() {
  const dispatch = useDispatch();
  const { accounts, loading, error, filters, pagination } = useSelector((state) => state.accounts);
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const tabs = ["All", "Active", "Favorites", "Re-billed", "Archived"];

  useEffect(() => {
    dispatch(fetchAccounts({ ...filters, status: activeTab.toLowerCase() }));
  }, [dispatch, activeTab, filters]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    dispatch(setFilters({ search: value }));
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    dispatch(setFilters({ status: tab.toLowerCase() }));
  };

  const handleDeleteAccount = (id) => {
    if (window.confirm("Are you sure you want to delete this account?")) {
      dispatch(deleteAccount(id));
    }
  };

  const getFilteredAccounts = () => {
    if (activeTab === "All") return accounts;
    return accounts.filter(acc => {
      if (activeTab === "Active") return acc.status === "Connected";
      if (activeTab === "Favorites") return acc.isFavorite;
      if (activeTab === "Re-billed") return acc.isRebilled;
      if (activeTab === "Archived") return acc.isArchived;
      return true;
    });
  };

  const filtered = getFilteredAccounts();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-blue-600 text-sm font-medium cursor-pointer">
            Account Snapshot
          </h1>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search for an account..."
              value={searchTerm}
              onChange={handleSearch}
              className="border border-gray-300 rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <button className="border border-gray-300 px-4 py-2 rounded-md text-sm hover:bg-gray-100 flex items-center gap-1">
            <Folder size={14} /> New Folder
          </button>
          <button className="bg-black text-white px-4 py-2 rounded-md text-sm flex items-center gap-1 hover:bg-gray-800">
            <Plus size={14} /> New Sub-account
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b text-sm mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`pb-2 ${
              activeTab === tab
                ? "border-b-2 border-blue-600 text-blue-600 font-medium"
                : "text-gray-500"
            }`}
          >
            {tab} ({tab === "All" ? accounts.length : filtered.length})
          </button>
        ))}
      </div>

      {/* Breadcrumb */}
      <div className="text-xs text-gray-500 mb-2">
        Home / <span className="capitalize">{activeTab}</span> /{" "}
        <span className="text-blue-600 cursor-pointer">Select all</span>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {typeof error === 'string' ? error : error.message || 'An error occurred'}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {/* Table */}
      {!loading && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b">
              <tr>
                <th className="p-3 text-left font-medium">NAME</th>
                <th className="p-3 text-left font-medium">LOCATION ID</th>
                <th className="p-3 text-left font-medium">WALLET</th>
                <th className="p-3 text-left font-medium">CONNECTION STATUS</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-400">
                    <span className="inline-flex items-center gap-2">
                      <span className="text-xl">🚫</span> No locations to display
                    </span>
                  </td>
                </tr>
              ) : (
                filtered.map((acc) => (
                  <tr
                    key={acc.id}
                    className="border-b hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-3 align-middle">
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-indigo-600 cursor-pointer hover:underline">
                          {acc.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-3 text-gray-600 align-middle">
                      {acc.locationId}
                    </td>

                    <td className="p-3 align-middle">{acc.wallet}</td>

                    <td className="p-3 text-green-600 align-middle">
                      <div className="flex items-center gap-2">
                        <Link size={14} />
                        <span>{acc.status}</span>
                      </div>
                    </td>

                    <td className="p-3 text-right align-middle">
                      <div className="flex gap-2 justify-end items-center">
                        <Users
                          className="text-gray-400 hover:text-gray-600 cursor-pointer"
                          size={16}
                        />
                        <Trash2
                          className="text-red-400 hover:text-red-600 cursor-pointer"
                          size={16}
                          onClick={() => handleDeleteAccount(acc.id)}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Footer */}
          <div className="flex items-center justify-between p-3 text-sm text-gray-500 border-t">
            <div className="flex items-center gap-2">
              <select className="border border-gray-300 rounded px-2 py-1 text-sm">
                <option>10</option>
                <option>20</option>
                <option>50</option>
              </select>
              <span>Showing 1 - {filtered.length}</span>
            </div>
            <div className="flex items-center gap-1">
              <p>page {pagination.page} of {Math.ceil(pagination.total / pagination.limit)}</p>
              <button className="px-2 py-1 border rounded">&lt;</button>
              <button className="px-2 py-1 border rounded">&gt;</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SubAccounts; 