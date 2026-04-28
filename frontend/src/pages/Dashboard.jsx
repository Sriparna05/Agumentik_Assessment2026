import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";
import { fetchTasks } from "../store/taskSlice";
import { logout } from "../store/authSlice";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import Insights from "../components/Insights";

const socket = io("http://localhost:5000");

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      dispatch(fetchTasks());
      socket.emit("joinRoom", user.id);

      // Real-time update listener (Module 3)
      socket.on("taskUpdate", () => {
        dispatch(fetchTasks());
      });
    }
    return () => socket.off("taskUpdate");
  }, [dispatch, user]);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800">
            Hi, {user?.name} 👋
          </h1>
          <button
            onClick={() => dispatch(logout())}
            className="text-red-500 font-semibold hover:text-red-700"
          >
            Logout
          </button>
        </div>
        <Insights />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <TaskForm />
          </div>
          <div className="md:col-span-2">
            <TaskList />
          </div>
        </div>
      </div>
    </div>
  );
}
