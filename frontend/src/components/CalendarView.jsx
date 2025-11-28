import React, { useEffect, useState } from "react";
import { useCalendarApp, ScheduleXCalendar } from "@schedule-x/react";
import {
  createViewDay,
  createViewMonthAgenda,
  createViewMonthGrid,
  createViewWeek,
} from "@schedule-x/calendar";
// import { createDragAndDropPlugin } from '@schedule-x/drag-and-drop';
import "@schedule-x/theme-default/dist/index.css";
import axios from "axios";
import Navbar from "./Navbar";

const CalendarView = () => {
  const [events, setEvents] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const token = localStorage.getItem("token");

  const calendars = {
    pending: {
      colorName: "pending",
      lightColors: {
        main: "#f97316",
        container: "#ffedd5",
        onContainer: "#9a3412",
      },
    },
    completed: {
      colorName: "completed",
      lightColors: {
        main: "#22c55e",
        container: "#dcfce7",
        onContainer: "#166534",
      },
    },
    overdue: {
      colorName: "overdue",
      lightColors: {
        main: "#ef4444",
        container: "#fee2e2",
        onContainer: "#991b1b",
      },
    },
  };

  const calendar = useCalendarApp({
    views: [
      createViewDay(),
      createViewWeek(),
      createViewMonthGrid(),
      createViewMonthAgenda(),
    ],
    events: events,
    calendars: calendars,
    // plugins: [createDragAndDropPlugin()],
  });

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

    const fetchTasks = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/topics?view=assignedToMe",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const fetchedEvents = res.data.map((topic) => {
          let status = topic.status.toLowerCase(); // pending, in progress, completed
          const deadline = topic.deadline ? new Date(topic.deadline) : null;
          const now = new Date();

          let calendarId = "pending";
          if (status === "completed") {
            calendarId = "completed";
          } else if (deadline && deadline < now) {
            calendarId = "overdue";
          }

          // Format dates to YYYY-MM-DD HH:mm
          const formatDate = (date) => {
            if (!date) return null;
            const d = new Date(date);
            return d.toISOString().slice(0, 16).replace('T', ' ');
          };

          const start = formatDate(topic.startDate) || formatDate(new Date());
          // Default end to 1 hour after start if no deadline, otherwise use deadline
          let end = formatDate(topic.deadline);
          if (!end) {
            const startDate = new Date(start);
            startDate.setHours(startDate.getHours() + 1);
            end = formatDate(startDate);
          }

          return {
            id: topic.id || topic._id,
            title: topic.topicName,
            start: start,
            end: end,
            calendarId: calendarId,
          };
        });

        if (calendar && calendar.events) {
          if (calendar.events.set) {
            calendar.events.set(fetchedEvents);
          } else {
            fetchedEvents.forEach(e => calendar.events.add(e));
          }
        }

        setEvents(fetchedEvents);

      } catch (err) {
        console.error("Error fetching tasks for calendar:", err);
      }
    };

    if (token) {
      fetchCurrentUser();
      fetchTasks();
    }
  }, [token, calendar]);

  return (
    <div>
      <Navbar currentUser={currentUser} />
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">My Task Calendar</h1>
        <div className="sx-react-calendar-wrapper h-[600px] w-full">
          <ScheduleXCalendar calendarApp={calendar} />
        </div>
      </div>
    </div>
  );
};

export default CalendarView;

