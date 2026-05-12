"use client";

import { useState, useEffect } from "react";
import { Bundle, bundles as defaultBundles, getBundles } from "@/lib/bundles";

const STORAGE_KEY = "itd_custom_bundles";

const categoryLabels: Record<string, string> = {
  "data-once": "Data Bundles - Buy Once Daily",
  "buy-many": "Buy Many Times Offers",
  sms: "SMS Offers",
  minutes: "Minutes Offers",
};

const categoryKeys = ["data-once", "buy-many", "sms", "minutes"] as const;

function generateId(): string {
  return `bundle-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function PackagesPage() {
  const [allBundles, setAllBundles] = useState<Bundle[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Bundle & { description?: string }>({
    id: "",
    category: "data-once",
    offer: "",
    price: 0,
    duration: "",
    description: "",
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [addCategory, setAddCategory] = useState<Bundle["category"]>("data-once");
  const [addForm, setAddForm] = useState({
    offer: "",
    price: 0,
    duration: "",
    description: "",
  });
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    setAllBundles(getBundles());
  }, []);

  const showMessage = (type: "success" | "error", text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const saveBundles = (updated: Bundle[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setAllBundles(updated);
    showMessage("success", "Packages saved successfully.");
  };

  const handleEdit = (bundle: Bundle) => {
    setEditingId(bundle.id);
    setEditForm({ ...bundle });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleSaveEdit = () => {
    if (!editForm.offer.trim() || editForm.price <= 0 || !editForm.duration.trim()) {
      showMessage("error", "Please fill in all required fields (offer, price, duration).");
      return;
    }
    const updated = allBundles.map((b) =>
      b.id === editingId ? { ...editForm } : b
    );
    saveBundles(updated);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    const updated = allBundles.filter((b) => b.id !== id);
    saveBundles(updated);
    setDeleteConfirm(null);
  };

  const handleAdd = () => {
    if (!addForm.offer.trim() || addForm.price <= 0 || !addForm.duration.trim()) {
      showMessage("error", "Please fill in all required fields (offer, price, duration).");
      return;
    }
    const newBundle: Bundle = {
      id: generateId(),
      category: addCategory,
      offer: addForm.offer.trim(),
      price: addForm.price,
      duration: addForm.duration.trim(),
      description: addForm.description.trim() || undefined,
    };
    const updated = [...allBundles, newBundle];
    saveBundles(updated);
    setAddForm({ offer: "", price: 0, duration: "", description: "" });
    setShowAddForm(false);
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAllBundles([...defaultBundles]);
    showMessage("success", "Packages reset to defaults.");
  };

  const getBundlesByCategory = (cat: string) =>
    allBundles.filter((b) => b.category === cat);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-white">Packages</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddForm(true)}
            className="px-4 py-2 bg-safaricom-green text-white rounded-lg text-sm font-medium hover:bg-safaricom-green/90 transition-colors"
          >
            + Add Package
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-white/10 text-gray-300 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors"
          >
            Reset to Defaults
          </button>
        </div>
      </div>

      {/* Toast message */}
      {message && (
        <div
          className={`p-3 rounded-lg text-sm ${
            message.type === "success"
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-red-500/20 text-red-400 border border-red-500/30"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Add Package Form */}
      {showAddForm && (
        <div className="glass rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Add New Package</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Category</label>
              <select
                value={addCategory}
                onChange={(e) => setAddCategory(e.target.value as Bundle["category"])}
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
              >
                {categoryKeys.map((key) => (
                  <option key={key} value={key} className="bg-gray-900">
                    {categoryLabels[key]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Offer Name</label>
              <input
                type="text"
                value={addForm.offer}
                onChange={(e) => setAddForm({ ...addForm, offer: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                placeholder="e.g. 2GB"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Price (KSh)</label>
              <input
                type="number"
                value={addForm.price || ""}
                onChange={(e) => setAddForm({ ...addForm, price: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                placeholder="e.g. 100"
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Duration</label>
              <input
                type="text"
                value={addForm.duration}
                onChange={(e) => setAddForm({ ...addForm, duration: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                placeholder="e.g. 24hrs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm text-gray-400 mb-1">Description (optional)</label>
              <input
                type="text"
                value={addForm.description}
                onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                placeholder="e.g. Best value daily data bundle"
              />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-safaricom-green text-white rounded-lg text-sm font-medium hover:bg-safaricom-green/90 transition-colors"
            >
              Add Package
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-white/10 text-gray-300 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Bundles grouped by category */}
      {categoryKeys.map((catKey) => {
        const catBundles = getBundlesByCategory(catKey);
        if (catBundles.length === 0) return null;
        return (
          <div key={catKey} className="glass rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">
              {categoryLabels[catKey]}
            </h2>
            <div className="space-y-3">
              {catBundles.map((bundle) => (
                <div key={bundle.id}>
                  {editingId === bundle.id ? (
                    /* Edit form inline */
                    <div className="p-4 rounded-lg bg-white/5 border border-safaricom-green/30 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Category</label>
                          <select
                            value={editForm.category}
                            onChange={(e) =>
                              setEditForm({ ...editForm, category: e.target.value as Bundle["category"] })
                            }
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                          >
                            {categoryKeys.map((key) => (
                              <option key={key} value={key} className="bg-gray-900">
                                {categoryLabels[key]}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Offer Name</label>
                          <input
                            type="text"
                            value={editForm.offer}
                            onChange={(e) => setEditForm({ ...editForm, offer: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Price (KSh)</label>
                          <input
                            type="number"
                            value={editForm.price || ""}
                            onChange={(e) => setEditForm({ ...editForm, price: Number(e.target.value) })}
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                            min="1"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Duration</label>
                          <input
                            type="text"
                            value={editForm.duration}
                            onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs text-gray-400 mb-1">Description (optional)</label>
                          <input
                            type="text"
                            value={editForm.description || ""}
                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
                            placeholder="Optional description"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleSaveEdit}
                          className="px-3 py-1.5 bg-safaricom-green text-white rounded-lg text-sm font-medium hover:bg-safaricom-green/90 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="px-3 py-1.5 bg-white/10 text-gray-300 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Display mode */
                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="text-white font-medium">{bundle.offer}</span>
                          <span className="text-safaricom-green font-bold">KSh {bundle.price}</span>
                          <span className="text-gray-400 text-sm">{bundle.duration}</span>
                        </div>
                        {bundle.description && (
                          <p className="text-xs text-gray-500 mt-1">{bundle.description}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 ml-3 shrink-0">
                        <button
                          onClick={() => handleEdit(bundle)}
                          className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                          title="Edit"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        {deleteConfirm === bundle.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleDelete(bundle.id)}
                              className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs font-medium hover:bg-red-500/30 transition-colors"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(null)}
                              className="px-2 py-1 bg-white/10 text-gray-400 rounded text-xs font-medium hover:bg-white/20 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirm(bundle.id)}
                            className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
