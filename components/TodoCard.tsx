type Todo = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

type TodoCardProps = {
  todo: Todo;
  onEdit: () => void;
  onDelete: () => void;
};

export default function TodoCard({ todo, onEdit, onDelete }: TodoCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <h2 className="text-lg font-semibold">{todo.title}</h2>

        <span
          className={`text-xs px-2 py-1 rounded-full ${
            todo.completed
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {todo.completed ? "Completed" : "Pending"}
        </span>
      </div>

      <p className="text-gray-600 mt-3">{todo.description}</p>

      <div className="flex justify-end gap-2 mt-6">
        <button
          onClick={onEdit}
          className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
