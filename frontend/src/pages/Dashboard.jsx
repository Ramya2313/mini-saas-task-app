
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTasks, createTask } from "../services/api";
import Navbar from "../components/Navbar";
import TaskItem from "../components/TaskItem";
const Dashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (!localStorage.getItem("token")) navigate("/login"); else fetchTasks(); }, []);
  const fetchTasks = async () => { try { const res = await getTasks(); setTasks(res.data); } catch { navigate("/login"); } finally { setLoading(false); } };
  const handleAdd = async (e) => {
    e.preventDefault();
    await createTask(form);
    setForm({ title: "", description: "" });
    fetchTasks();
  };
  const cols = [
    { label: "📌 Todo", items: tasks.filter(t => t.status === "todo"), color: "text-gray-600" },
    { label: "⚡ In Progress", items: tasks.filter(t => t.status === "in-progress"), color: "text-yellow-600" },
    { label: "✅ Done", items: tasks.filter(t => t.status === "done"), color: "text-green-600" },
  ];
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">➕ New Task</h2>
          <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3">
            <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Task title..." required className="flex-1 border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Description (optional)" className="flex-1 border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            <button type="submit" className="bg-indigo-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition">Add Task</button>
          </form>
        </div>
        {loading ? <p className="text-center text-gray-400">Loading...</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {cols.map(({ label, items, color }) => (
              <div key={label}>
                <h3 className={`font-bold text-sm uppercase tracking-wider mb-3 ${color}`}>{label} ({items.length})</h3>
                <div className="space-y-3">
                  {items.length === 0
                    ? <p className="text-gray-300 text-sm text-center py-8 border-2 border-dashed rounded-xl">No tasks</p>
                    : items.map(task => <TaskItem key={task.id} task={task} onRefresh={fetchTasks} />)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default Dashboard;
