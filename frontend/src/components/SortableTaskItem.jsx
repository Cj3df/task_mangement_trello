import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SortableTaskItem = ({
  task,
  user,
  activeTaskForSubtask,
  setActiveTaskForSubtask,
  newSubtaskValues,
  setNewSubtaskValues,
  handleAddSubtask,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
      userId: user.id,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "5px",
    backgroundColor: "var(--card-bg)",
    color: "var(--text-color)",
    cursor: "move",
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div
        onClick={() =>
          setActiveTaskForSubtask(
            activeTaskForSubtask === task.id ? null : task.id
          )
        }
      >
        <strong>{task.title}</strong>
      </div>

      {/* Subtasks & Input Area */}
      {(task.subtasks.length > 0 || activeTaskForSubtask === task.id) && (
        <div style={{ marginLeft: "20px", marginTop: "5px" }}>
          {task.subtasks.map((sub, idx) => (
            <div key={idx}>- {sub}</div>
          ))}

          {activeTaskForSubtask === task.id && (
            <div style={{ marginTop: "5px" }} onMouseDown={(e) => e.stopPropagation()}>
              <input
                type="text"
                placeholder="New subtask..."
                className="w-full p-2 mb-2 border rounded bg-white dark:bg-slate-700 text-black dark:text-white border-gray-300 dark:border-slate-600"
                value={newSubtaskValues[task.id] || ""}
                onChange={(e) =>
                  setNewSubtaskValues({
                    ...newSubtaskValues,
                    [task.id]: e.target.value,
                  })
                }
                onKeyDown={(e) =>
                  e.key === "Enter" && handleAddSubtask(task.id, user.id)
                }

              />
              <button
                onClick={() => handleAddSubtask(task.id, user.id)}
                className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-500 text-white px-3 py-1 rounded text-sm"
              >
                Add
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SortableTaskItem;