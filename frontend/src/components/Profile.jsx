import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const Profile = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [theme, setTheme] = useState("light");
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get("http://localhost:5000/api/users/me", config);
        setCurrentUser(res.data);
        setTheme(res.data.themePreference);
        setName(res.data.name);
        setAge(res.data.age || "");
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUser();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.put(
        "http://localhost:5000/api/users/profile",
        { name, age },
        config
      );
      alert("Profile updated successfully");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile");
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      alert("New passwords do not match");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };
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
      console.error("Error changing password:", error.response?.data);
      alert("Error changing password");
    }
  };

  const handleThemeChange = async (newTheme) => {
    try {
      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };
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
    <div>
      <Navbar currentUser={currentUser} />
      <div className={`profile-container ${theme}`} style={{ marginTop: "20px" }}>
        <h2>User Profile</h2>
        
        <div className="theme-switcher">
          <label className="switch">
            <input
              type="checkbox"
              checked={theme === "dark"}
              onChange={() =>
                handleThemeChange(theme === "light" ? "dark" : "light")
              }
            />
            <span className="slider round"></span>
          </label>
        </div>

        <form onSubmit={handleProfileUpdate} style={{ marginBottom: "30px" }}>
          <h3>Personal Details</h3>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            min="0"
          />
          <button type="submit">Update Details</button>
        </form>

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
    </div>
  );
};

export default Profile;
