import { useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

export default function TaskForm() {
  const token = useSelector((state) => state.auth.token);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Development",
    deadline: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/tasks", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setForm({
        title: "",
        description: "",
        category: "Development",
        deadline: "",
      });
    } catch (err) {
      alert("Failed to create task");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4"
    >
      <h2 className="text-lg font-bold">New Task</h2>
      <input
        required
        className="p-2 border rounded"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        className="p-2 border rounded"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <input
        required
        className="p-2 border rounded"
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />
      <input
        required
        type="datetime-local"
        className="p-2 border rounded"
        value={form.deadline}
        onChange={(e) => setForm({ ...form, deadline: e.target.value })}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700 transition"
      >
        Add Task
      </button>
    </form>
  );
}
