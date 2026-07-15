"use client";

import { useEffect, useState } from "react";
import { Todo } from "@/types/todo";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingTodo: Todo | null;
  onSave: (todo: Todo) => void;
};

export default function TodoDrawer({
  open,
  onOpenChange,
  editingTodo,
  onSave,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description);
      setCompleted(editingTodo.completed);
    } else {
      setTitle("");
      setDescription("");
      setCompleted(false);
    }
  }, [editingTodo, open]);

  function handleSubmit() {
    if (!title.trim()) return;

    onSave({
      id: editingTodo?.id ?? Date.now(),
      title,
      description,
      completed,
    });

    onOpenChange(false);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{editingTodo ? "Edit Todo" : "Add New Todo"}</SheetTitle>

          <SheetDescription>
            {editingTodo ? "Update your task." : "Create a new task."}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-8 space-y-6">
          <div>
            <label className="text-sm font-medium">Title</label>

            <Input
              className="mt-2"
              placeholder="Enter title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>

            <Textarea
              className="mt-2"
              rows={5}
              placeholder="Enter description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {editingTodo && (
            <div>
              <label className="text-sm font-medium mb-2 block">Status</label>

              <div className="flex items-center gap-3">
                <input
                  id="completed"
                  type="checkbox"
                  checked={completed}
                  onChange={(e) => setCompleted(e.target.checked)}
                />

                <label htmlFor="completed">Mark as completed</label>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>

            <Button onClick={handleSubmit}>
              {editingTodo ? "Update Todo" : "Create Todo"}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
