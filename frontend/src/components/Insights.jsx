import { useSelector } from "react-redux";

export default function Insights() {
  const tasks = useSelector((state) => state.tasks.list);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = total - completed;

  // Tasks completed today
  const today = new Date().toDateString();
  const completedToday = tasks.filter(
    (t) =>
      t.status === "Completed" &&
      new Date(t.updatedAt).toDateString() === today,
  ).length;

  // Most active category
  const categories = tasks.map((t) => t.category);
  const mostActive =
    categories
      .sort(
        (a, b) =>
          categories.filter((v) => v === a).length -
          categories.filter((v) => v === b).length,
      )
      .pop() || "N/A";

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500">Total Tasks</p>
        <p className="text-2xl font-bold">{total}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500">Completed Today</p>
        <p className="text-2xl font-bold text-green-600">{completedToday}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500">Pending Tasks</p>
        <p className="text-2xl font-bold text-orange-500">{pending}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500">Top Category</p>
        <p className="text-xl font-bold text-blue-600 truncate">{mostActive}</p>
      </div>
    </div>
  );
}
