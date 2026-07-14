import React from "react";
import { Link } from "react-router-dom";
import { getCurrentUser } from "../api/config";
import "./profile.css";

export default function Profile() {
  const user = getCurrentUser();

  return (
    <div className="profile-page">
      <div className="profile-container">
        <Link to="/home" className="profile-back">
          ← Dashboard
        </Link>

        <h1 className="profile-title">My Profile</h1>
        <p className="profile-subtitle">Manage your account information</p>

        <div className="profile-card">
          <div className="profile-avatar">
            {(user?.username || "U")[0].toUpperCase()}
          </div>

          <div className="profile-field">
            <label>Username</label>
            <div className="field-value">{user?.username}</div>
          </div>

          <div className="profile-field">
            <label>Email</label>
            <div className="field-value">{user?.email}</div>
          </div>

          <div className="profile-field">
            <label>Status</label>
            <div className="status-active">
              <span className="status-dot"></span>
              Active
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}