"use client";
import TodoCard from "@/components/TodoCard";

const todos = [
  {
    id: 1,
    title: "Wash dishes and fork",
    description: "just wash",
    completed: false,
  },
  {
    id: 2,
    title: "Study Next.js",
    description: "Finish assignment",
    completed: true,
  },
  {
    id: 3,
    title: "Buy groceries",
    description: "Milk, Eggs, Bread",
    completed: false,
  },
  {
    id: 4,
    title: "Exercise",
    description: "30-minute walk",
    completed: true,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold">Task Dashboard</h1>

            <p className="text-gray-600 mt-2">
              Manage, update, and deploy your task collection.
            </p>
          </div>

          <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800">
            + Add Todo
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onEdit={() => alert("Edit")}
              onDelete={() => alert("Delete")}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
