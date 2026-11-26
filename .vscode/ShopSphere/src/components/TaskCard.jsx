
import React from "react";
import "./TaskCard.css";

function TaskCard({ title, description, status, icon }) {
  return (
    <div className="task-card">
      <div className="task-card-header">
        <span className="task-icon">{icon}</span>
        <span className={`task-status ${status.toLowerCase()}`}>
          {status}
        </span>
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <button className="task-button">
        View Details
      </button>
    </div>
  );
}

export default TaskCard;
