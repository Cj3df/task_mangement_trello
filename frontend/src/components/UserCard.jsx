import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import SortableTaskItem from "./SortableTaskItem";

const UserCard = ({
  user,
  newTaskValues,
  setNewTaskValues,
  handleAddTask,
  newSubtaskValues,
  setNewSubtaskValues,
  handleAddSubtask,
  activeTaskForSubtask,
  setActiveTaskForSubtask,
}) => {
  // Make the container droppable for empty lists
  const { setNodeRef } = useDroppable({
    id: user.id,
    data: { type: "User", user },
  });

  return (
    <div className="rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col h-full transition-transform duration-300">
      <div className="p-4 border-b  flex items-center justify-between ">
        <div className="flex items-center gap-3">
          {/* <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
            {user.avatar}
          </div> */}
          <h3 className="font-bold truncate">{user.name}</h3>
        </div>
        <span className="text-xs font-medium bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">
          {user.tasks.length} Topics
        </span>
      </div>

      {/* Droppable Area */}
      <div
        ref={setNodeRef}
        className="flex-1 p-4   overflow-y-auto max-h-[300px] min-h-[150px]"
      >
        <SortableContext
          items={user.tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {user.tasks.length === 0 ? (
              <div className="h-24 flex flex-col items-center justify-center text-slate-400 text-sm italic border-2 border-dashed border-slate-200  rounded-lg">
                <p>No active topics.</p>
                <p>Drop here or add below.</p>
              </div>
            ) : (
              user.tasks.map((task) => (
                <SortableTaskItem
                  key={task.id}
                  task={task}
                  user={user}
                  activeTaskForSubtask={activeTaskForSubtask}
                  setActiveTaskForSubtask={setActiveTaskForSubtask}
                  newSubtaskValues={newSubtaskValues}
                  setNewSubtaskValues={setNewSubtaskValues}
                  handleAddSubtask={handleAddSubtask}
                />
              ))
            )}
          </div>
        </SortableContext>
      </div>

      <div className="p-4 border-t border-slate-100 ">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add new topic..."
            className="flex-1    border border-slate-200  dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2  focus:border-transparent transition-all text:white text-black "
            value={newTaskValues[user.id] || ""}
            onChange={(e) =>
              setNewTaskValues({ ...newTaskValues, [user.id]: e.target.value })
            }
            onKeyDown={(e) => e.key === "Enter" && handleAddTask(user.id)}
          />
          <button
            onClick={() => handleAddTask(user.id)}
            className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-500 text-white p-2 rounded-lg transition-colors shadow-sm font-bold"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
