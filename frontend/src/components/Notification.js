import React from "react";

const Notification = ({ message }) => {
  if (!message) return null;
  return (
    <div style={{ background: "#f0ad4e", padding: "0.5rem", margin: "1rem 0" }}>
      {message}
    </div>
  );
};

export default Notification;