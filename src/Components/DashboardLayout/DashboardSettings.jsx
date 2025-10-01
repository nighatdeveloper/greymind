import React, { useState } from "react";

export default function DashboardSettings() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    theme: "light",
    notifications: true,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [deleteMsg, setDeleteMsg] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // ✅ Settings Save API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      console.log("✅ Settings API Response:", data);
      setMessage("✅ Settings updated successfully ");
    } catch (error) {
      console.error("❌ Error:", error);
      setMessage("❌ Failed to update settings. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // 🗑️ Delete Account Fake API
  const handleDelete = async () => {
    if (!window.confirm("⚠️ Are you sure you want to delete your account?")) return;

    setDeleteMsg("⏳ Deleting account...");
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
        method: "DELETE",
      });

      if (res.ok) {
        console.log("🗑️ Account Deleted");
        setDeleteMsg("✅ Account deleted successfully!");
      } else {
        setDeleteMsg("❌ Failed to delete account.");
      }
    } catch (error) {
      console.error("❌ Delete Error:", error);
      setDeleteMsg("❌ Something went wrong.");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded-xl p-6 mt-8">
      <h1 className="text-2xl font-bold mb-5 text-gray-800">⚙️ Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        <input
          type="password"
          name="password"
          placeholder="New Password"
          value={form.password}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="notifications"
              checked={form.notifications}
              onChange={handleChange}
              className="w-5 h-5 accent-teal-600"
            />
            Notifications
          </label>

          <select
            name="theme"
            value={form.theme}
            onChange={handleChange}
            className="border px-3 py-1 rounded-lg focus:ring-2 focus:ring-teal-500"
          >
            <option value="light">🌞 Light</option>
            <option value="dark">🌙 Dark</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg text-white transition ${
            loading ? "bg-gray-400" : "bg-teal-600 hover:bg-teal-700"
          }`}
        >
          {loading ? "⏳ Saving..." : "Save Changes"}
        </button>
      </form>

      {message && (
        <p className="mt-4 text-center font-semibold text-teal-700">{message}</p>
      )}

      {/* 🗑️ Delete Account Section */}
      <div className="mt-8 border-t pt-4">
        <h2 className="text-lg font-semibold text-red-600 mb-2">Danger Zone</h2>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white w-full py-2 rounded-lg hover:bg-red-700 transition"
        >
          Delete Account
        </button>

        {deleteMsg && (
          <p className="mt-3 text-center font-semibold text-red-500">{deleteMsg}</p>
        )}
      </div>
    </div>
  );
}
