import { useEffect, useState } from "react";
import axios from "../api/axios";
import {
  FaCheckCircle,
  FaClock,
  FaList,
  FaTasks,
} from "react-icons/fa";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "active",
  });
  const [editId, setEditId] = useState(null);

  // ⭐ NEW STATE (for highlight)
  const [selectedId, setSelectedId] = useState(null);

  const fetchItems = async () => {
    const res = await axios.get("/items");
    setItems(res.data);
  };

  const fetchStats = async () => {
    const res = await axios.get("/items/stats");
    setStats(res.data);
  };

  useEffect(() => {
    fetchItems();
    fetchStats();
  }, []);

  const handleSubmit = async () => {
    if (!form.title || !form.description) return;

    if (editId) {
      await axios.put(`/items/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("/items", form);
    }

    setForm({ title: "", description: "", status: "active" });
    fetchItems();
    fetchStats();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    await axios.delete(`/items/${id}`);
    fetchItems();
    fetchStats();
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.id);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const statusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-200 text-green-800";
      case "pending":
        return "bg-yellow-200 text-yellow-800";
      case "completed":
        return "bg-purple-200 text-purple-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10 text-white">
        <h1 className="text-4xl font-bold flex items-center gap-2">
          <FaTasks /> Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="px-6 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 transition"
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        <StatCard icon={<FaList />} label="Total" value={stats.total} />
        <StatCard icon={<FaCheckCircle />} label="Active" value={stats.active} />
        <StatCard icon={<FaClock />} label="Pending" value={stats.pending} />
        <StatCard icon={<FaTasks />} label="Completed" value={stats.completed} />
      </div>

      {/* FORM */}
      <div className="bg-white/20 backdrop-blur-lg p-6 rounded-2xl border border-white/30 shadow-lg mb-10 flex flex-wrap gap-3">
        <input
          placeholder="Title"
          className="bg-white/30 p-3 rounded-lg flex-1 outline-none text-white placeholder-white"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Description"
          className="bg-white/30 p-3 rounded-lg flex-1 outline-none text-white placeholder-white"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <select
          className="bg-white/30 p-3 rounded-lg text-white outline-none"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option className="text-black" value="active">Active</option>
          <option className="text-black" value="pending">Pending</option>
          <option className="text-black" value="completed">Completed</option>
        </select>

        <button
          onClick={handleSubmit}
          className="px-6 py-2 rounded-lg font-semibold bg-white text-purple-600 hover:scale-105 transition"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* ITEMS */}
      <div className="space-y-5">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className={`p-5 rounded-2xl border flex justify-between items-center transition shadow-lg cursor-pointer
              ${
                selectedId === item.id
                  ? "bg-white/40 border-white scale-[1.03] shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                  : "bg-white/20 border-white/30 hover:scale-[1.02]"
              }
            `}
          >
            <div>
              <h3 className="font-semibold text-lg text-white">
                {item.title}
              </h3>
              <p className="text-gray-200">{item.description}</p>

              <span
                className={`text-xs px-3 py-1 rounded mt-2 inline-block ${statusColor(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(item);
                }}
                className="px-4 py-1 rounded-lg bg-blue-500 text-white"
              >
                Edit
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(item.id);
                }}
                className="px-4 py-1 rounded-lg bg-red-500 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* STAT CARD */
function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white/20 backdrop-blur-lg p-5 rounded-2xl border border-white/30 text-center shadow-md hover:scale-105 transition">
      <div className="text-3xl mb-2 text-white">{icon}</div>
      <h3 className="text-gray-200">{label}</h3>
      <p className="text-2xl font-bold text-white">
        {value || 0}
      </p>
    </div>
  );
}