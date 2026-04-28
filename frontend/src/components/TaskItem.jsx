

import { deleteTask, updateTask } from "../services/api";

const colors = {
  todo: "bg-gray-100 text-gray-600",
  "in-progress": "bg-yellow-100 text-yellow-700",
  done: "bg-green-100 text-green-700"
};

const TaskItem = ({ task, onRefresh }) => {
  const handleDelete = async () => {
    if (window.confirm("Delete?")) {
      await deleteTask(task.id);
      onRefresh();
    }
  };
  const handleStatus = async (e) => {
    await updateTask(task.id, { status: e.target.value });
    onRefresh();
  };
  return (
    <div className="bg-white rounded-xl border p-4 flex justify-between gap-4">
      <div>
        <h3 className="font-semibold text-gray-800">{task.title}</h3>
        {task.description && <p className="text-sm text-gray-500 mt-1">{task.description}</p>}
        <span className={["inline-block mt-2 text-xs px-2 py-0.5 rounded-full", colors[task.status]].join(" ")}>{task.status}</span>
      </div>
      <div className="flex flex-col items-end gap-2">
        <select value={task.status} onChange={handleStatus} className="text-xs border rounded-lg px-2 py-1">
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={handleDelete} className="text-xs text-red-400 hover:text-red-600">Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;
