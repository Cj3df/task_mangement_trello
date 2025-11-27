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
    backgroundColor: "white",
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
              <button onClick={() => handleAddSubtask(task.id, user.id)}>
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