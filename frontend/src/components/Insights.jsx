import { useSelector } from "react-redux";

export default function Insights() {
  const insights = useSelector((state) => state.tasks.insights);
  if (!insights) return null;

  const cards = [
    { label: "Total Tasks", value: insights.total, color: "text-blue-600" },
    { label: "Pending", value: insights.pending, color: "text-orange-500" },
    {
      label: "Completed Today",
      value: insights.dailyActivity,
      color: "text-green-600",
    },
    {
      label: "Top Category",
      value: insights.mostActiveCategory,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {cards.map((c, i) => (
        <div
          key={i}
          className="bg-white p-5 rounded-xl shadow-sm border border-gray-100"
        >
          <p className="text-sm text-gray-500 font-medium">{c.label}</p>
          <p className={`text-2xl font-bold mt-1 ${c.color}`}>{c.value}</p>
        </div>
      ))}
    </div>
  );
}
