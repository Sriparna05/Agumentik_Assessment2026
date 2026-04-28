import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, fetchInsights } from "../store/taskSlice";
import { io } from "socket.io-client";
import Navbar from "../components/Navbar";
import Insights from "../components/Insights";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const socket = io("http://localhost:5000");

export default function Dashboard() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (user) {
      const loadData = () => {
        dispatch(fetchTasks());
        dispatch(fetchInsights());
      };

      loadData();

      // Module 3: Sockets
      socket.emit("joinRoom", user.id);
      socket.on("task_updated", loadData);

      return () => {
        socket.off("task_updated");
      };
    }
  }, [dispatch, user]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        <Insights />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <TaskForm />
          </div>
          <div className="lg:col-span-2">
            <TaskList />
          </div>
        </div>
      </main>
    </div>
  );
}
