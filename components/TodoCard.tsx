"use client";

import { Pencil, Trash2, Circle, CheckCircle2 } from "lucide-react";
import { Todo } from "@/types/todo";

type Props = {
  todo: Todo;
  onEdit: () => void;
  onDelete: () => void;
};

export default function TodoCard({ todo, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border hover:shadow-lg transition">
      <div className="p-5">
        <div className="flex gap-3">
          {todo.completed ? (
            <CheckCircle2 className="text-green-500 mt-1" size={22} />
          ) : (
            <Circle className="text-gray-300 mt-1" size={22} />
          )}

          <div className="flex-1">
            <h2 className="font-semibold text-lg">{todo.title}</h2>

            <p className="text-gray-500 text-sm mt-2">{todo.description}</p>
          </div>
        </div>
      </div>

      <div className="border-t px-5 py-4 flex justify-end gap-2">
        <button
          onClick={onEdit}
          className="flex items-center gap-2 border rounded-lg px-3 py-2 hover:bg-gray-100"
        >
          <Pencil size={16} />
          Edit
        </button>

        <button
          onClick={onDelete}
          className="flex items-center gap-2 bg-red-100 text-red-600 rounded-lg px-3 py-2 hover:bg-red-200"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}
