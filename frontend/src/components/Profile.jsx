import React, { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const fetchTheme = async () => {
      try {
        const token = localStorage.getItem("token");
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,   
          },
        };
        const res = await axios.get(
          "http://localhost:5000/api/users/me",
          config
        );
        setTheme(res.data.themePreference);
      } catch (error) {
        console.error("Error fetching theme:", error);
      }
    };
    fetchTheme();
  }, []);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      alert("New passwords do not match");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.put(
        "http://localhost:5000/api/users/password",
        { currentPassword, newPassword },
        config
      );
      alert("Password changed successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (error) {
      console.error("Error changing password:", error.response.data);
      alert("Error changing password");
    }
  };

  const handleThemeChange = async (newTheme) => {
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      await axios.put(
        "http://localhost:5000/api/users/theme",
        { theme: newTheme },
        config
      );
      setTheme(newTheme);
    } catch (error) {
      console.error("Error updating theme:", error);
    }
  };

  return (
    <div className={`profile-container ${theme}`}>
      <h2>User Profile</h2>
      <div className="theme-switcher">
        {/* <p>change Theme</p> */}
        <label className="switch">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={() =>
              handleThemeChange(theme === "light" ? "dark" : "light")
            }
          />
          <span className="slider round">toggle theme</span>
        </label>
      </div>
      <form onSubmit={handlePasswordChange}>
        <h3>Change Password</h3>
        <input
          type="password"
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmNewPassword}
          onChange={(e) => setConfirmNewPassword(e.target.value)}
          required
        />
        <button type="submit">Change Password</button>
      </form>
    </div>
  );
};

export default Profile;
