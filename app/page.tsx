"use client";

import { useState } from "react";

import TodoCard from "@/components/TodoCard";
import TodoDrawer from "@/components/TodoDrawer";
import DeleteDialog from "@/components/DeleteDialog";

import { Todo } from "@/types/todo";

const initialTodos: Todo[] = [
  {
    id: 1,
    title: "Wash dishes and fork",
    description: "Just wash",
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
  const [todos, setTodos] = useState(initialTodos);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  function openAddDrawer() {
    setEditingTodo(null);
    setDrawerOpen(true);
  }

  function openEditDrawer(todo: Todo) {
    setEditingTodo(todo);
    setDrawerOpen(true);
  }

  function handleSave(todo: Todo) {
    if (editingTodo) {
      setTodos((prev) =>
        prev.map((item) => (item.id === todo.id ? todo : item)),
      );
    } else {
      setTodos((prev) => [...prev, todo]);
    }

    setDrawerOpen(false);
    setEditingTodo(null);
  }

  function handleDelete(todo: Todo) {
    setSelectedTodo(todo);
    setDeleteOpen(true);
  }

  function confirmDelete() {
    if (!selectedTodo) return;

    setTodos((prev) => prev.filter((todo) => todo.id !== selectedTodo.id));

    setSelectedTodo(null);
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Header */}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-5xl font-bold">Tasks Dashboard</h1>

            <p className="text-gray-500 mt-2">
              Manage, update and deploy your task collection.
            </p>
          </div>

          <button
            onClick={openAddDrawer}
            className="rounded-xl bg-black px-6 py-3 text-white hover:bg-gray-800 transition"
          >
            + Add Todo
          </button>
        </div>

        {/* Todo Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onEdit={() => openEditDrawer(todo)}
              onDelete={() => handleDelete(todo)}
            />
          ))}
        </div>
      </div>

      {/* Drawer */}

      <TodoDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        editingTodo={editingTodo}
        onSave={handleSave}
      />

      {/* Delete Dialog */}

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={confirmDelete}
      />
    </main>
  );
}
