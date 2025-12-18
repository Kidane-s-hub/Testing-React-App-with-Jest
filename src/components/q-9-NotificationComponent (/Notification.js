// Import React (needed to use JSX)
import React from "react";

// Notification component accepts a "message" prop
const Notification = ({ message }) => {
  // Render the message if provided, otherwise show default text
  return <p>{message ? message : "No notifications."}</p>;
};

// Export the component for use in other files
export default Notification;
