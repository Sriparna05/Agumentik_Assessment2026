import { useSelector } from "react-redux";
import axios from "axios";

export default function TaskList() {
  const tasks = useSelector((state) => state.tasks.list);
  const token = useSelector((state) => state.auth.token);

  const updateStatus = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } },
    );
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
      <h2 className="text-lg font-bold text-gray-800">
        Your Tasks (Priority Sorted)
      </h2>
      <div className="flex flex-col gap-3">
        {tasks.map((task) => {
          const isOverdue =
            task.priorityScore === 1000 && task.status !== "Completed";
          return (
            <div
              key={task._id}
              className={`p-4 border rounded-lg flex justify-between items-start transition-all ${isOverdue ? "bg-red-50 border-red-300" : "bg-gray-50 border-gray-200"}`}
            >
              <div>
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  {task.title}
                  {isOverdue && (
                    <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                      Overdue
                    </span>
                  )}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                <div className="flex gap-3 mt-2 text-xs font-semibold text-gray-500">
                  <span className="bg-gray-200 px-2 py-1 rounded">
                    {task.category}
                  </span>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    Due: {new Date(task.deadline).toLocaleString()}
                  </span>
                  <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">
                    Status: {task.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <select
                  className="p-1 text-sm border rounded cursor-pointer"
                  value={task.status}
                  onChange={(e) => updateStatus(task._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <button
                  onClick={() => deleteTask(task._id)}
                  className="text-red-500 text-sm font-semibold hover:underline text-right"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
        {tasks.length === 0 && (
          <p className="text-gray-500 text-center py-4">
            No tasks yet. Create one!
          </p>
        )}
      </div>
    </div>
  );
}
