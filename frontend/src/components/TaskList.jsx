import { useSelector } from "react-redux";
import axios from "axios";

export default function TaskList() {
  const tasks = useSelector((state) => state.tasks.list);
  const token = useSelector((state) => state.auth.token);

  const handleUpdate = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } },
    );
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4 h-[600px] overflow-y-auto">
      <h2 className="text-lg font-bold">Your Tasks</h2>
      {tasks.length === 0 && <p className="text-gray-500">No tasks found.</p>}

      {tasks.map((task) => {
        const isOverdue =
          task.priorityScore === 9999 && task.status !== "Completed";
        return (
          <div
            key={task._id}
            className={`p-4 border rounded-lg flex justify-between items-start transition-all ${isOverdue ? "bg-red-50 border-red-200" : "hover:shadow-md"}`}
          >
            <div>
              <h3 className="font-bold flex items-center gap-2">
                {task.title}
                {isOverdue && (
                  <span className="bg-red-500 text-white text-[10px] px-2 py-1 rounded-full uppercase tracking-wider">
                    Overdue
                  </span>
                )}
                {task.priorityScore > 100 &&
                  !isOverdue &&
                  task.status !== "Completed" && (
                    <span className="bg-orange-500 text-white text-[10px] px-2 py-1 rounded-full uppercase tracking-wider">
                      High Priority
                    </span>
                  )}
              </h3>
              <p className="text-sm text-gray-600 mt-1">{task.description}</p>
              <div className="flex gap-2 mt-3 text-xs font-medium">
                <span className="bg-gray-100 px-2 py-1 rounded">
                  {task.category}
                </span>
                <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">
                  Due: {new Date(task.deadline).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 items-end">
              <select
                className="border p-1 rounded text-sm cursor-pointer outline-none"
                value={task.status}
                onChange={(e) => handleUpdate(task._id, e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <button
                onClick={() => handleDelete(task._id)}
                className="text-red-500 text-xs font-bold hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
