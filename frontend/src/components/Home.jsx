import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import Navbar from "./Navbar";
import UserCard from "./UserCard";
import SignUpView from "./SignUpView";

export default function App() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState("dashboard");

  // Input States
  const [newTaskValues, setNewTaskValues] = useState({});
  const [newSubtaskValues, setNewSubtaskValues] = useState({});
  const [activeTaskForSubtask, setActiveTaskForSubtask] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const token = localStorage.getItem("token");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const fetchUsers = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
  }, [token]);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCurrentUser(res.data);
      } catch (err) {
        console.error("Error fetching current user:", err);
      }
    };

    if (token) {
      fetchUsers();
      fetchCurrentUser();
    }
  }, [token, fetchUsers]);

  // --- Handlers ---

  const handleAddTask = async (userId) => {
    const title = newTaskValues[userId];
    if (!title || title.trim() === "") return;

    try {
      await axios.post(
        "http://localhost:5000/api/topics",
        { topicName: title, assignTo: userId, deadline: null },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewTaskValues((prev) => ({ ...prev, [userId]: "" }));
      fetchUsers();
    } catch (err) {
      console.error("Error creating task:", err);
    }
  };

  const handleAddSubtask = async (taskId) => {
    const content = newSubtaskValues[taskId];
    if (!content || content.trim() === "") return;

    try {
      await axios.post(
        `http://localhost:5000/api/subtopics/${taskId}`,
        { subTopicName: content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewSubtaskValues((prev) => ({ ...prev, [taskId]: "" }));
      setActiveTaskForSubtask(null);
      fetchUsers();
    } catch (err) {
      console.error("Error creating subtask:", err);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.password) return;

    try {
      await axios.post("http://localhost:5000/api/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      setFormData({ name: "", email: "", password: "" });
      setView("dashboard");
      fetchUsers();
    } catch (err) {
      console.error("Signup error:", err);
      alert("Error creating user");
    }
  };

  // --- Drag and Drop Logic ---

  const findContainer = (id) => {
    if (users.find((u) => u.id === id)) return id;
    const userWithTask = users.find((u) => u.tasks.find((t) => t.id === id));
    return userWithTask ? userWithTask.id : null;
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    const overId = over?.id;
    if (!overId || active.id === overId) return;

    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(overId);

    if (!activeContainer || !overContainer || activeContainer === overContainer) return;

    setUsers((prev) => {
      const activeUserIndex = prev.findIndex((u) => u.id === activeContainer);
      const overUserIndex = prev.findIndex((u) => u.id === overContainer);

      const activeTasks = prev[activeUserIndex].tasks;
      const overTasks = prev[overUserIndex].tasks;

      const activeTaskIndex = activeTasks.findIndex((t) => t.id === active.id);
      const isBelowOverItem =
        over &&
        active.rect.current.translated &&
        active.rect.current.translated.top > over.rect.top + over.rect.height;
      const modifier = isBelowOverItem ? 1 : 0;
      const overTaskIndex =
        overId === overContainer
          ? overTasks.length + 1
          : overTasks.findIndex((t) => t.id === overId) + modifier;

      let newActiveTasks = [...activeTasks];
      const [movedTask] = newActiveTasks.splice(activeTaskIndex, 1);

      let newOverTasks = [...overTasks];
      newOverTasks.splice(overTaskIndex, 0, movedTask);

      const newUsers = [...prev];
      newUsers[activeUserIndex] = { ...newUsers[activeUserIndex], tasks: newActiveTasks };
      newUsers[overUserIndex] = { ...newUsers[overUserIndex], tasks: newOverTasks };

      return newUsers;
    });
  };

  const handleDragEnd = async (event) => {
    const { active } = event;
    const newContainer = findContainer(active.id);
    if (newContainer) {
      try {
        await axios.put(
          `http://localhost:5000/api/topics/${active.id}`,
          { assignTo: newContainer },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        console.error("Error moving task:", err);
        fetchUsers();
      }
    }
  };

  return (
    <div>
      <Navbar currentUser={currentUser} />

      <div style={{ padding: "20px" }}>
        {view === "dashboard" ? (
          <>
            <div style={{ marginBottom: "20px" }}>
              <button onClick={() => setView("signup")}>
                + Add New User
              </button>
            </div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCorners}
              onDragOver={handleDragOver}
              onDragEnd={handleDragEnd}
            >
              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {users
                  .filter((user) => user.id !== currentUser?._id)
                  .map((user) => (
                    <UserCard
                      key={user.id}
                      user={user}
                      newTaskValues={newTaskValues}
                      setNewTaskValues={setNewTaskValues}
                      handleAddTask={handleAddTask}
                      newSubtaskValues={newSubtaskValues}
                      setNewSubtaskValues={setNewSubtaskValues}
                      handleAddSubtask={handleAddSubtask}
                      activeTaskForSubtask={activeTaskForSubtask}
                      setActiveTaskForSubtask={setActiveTaskForSubtask}
                    />
                  ))}
              </div>
            </DndContext>
          </>
        ) : (
          <SignUpView
            formData={formData}
            setFormData={setFormData}
            handleSignUp={handleSignUp}
            setView={setView}
          />
        )}
      </div>
    </div>
  );
}