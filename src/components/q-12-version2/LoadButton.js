// Import React and the useState hook for managing component state
import React, { useState } from "react";

// Import the API function that fetches the username
import { fetchUsername } from "./api";

// LoadButton functional component
const LoadButton = () => {
  // State to store the button text
  // Initially displays "Click to load"
  const [text, setText] = useState("Click to load");

  // Function executed when the button is clicked
  const handleClick = async () => {
    // Call the API to fetch the username
    const username = await fetchUsername();

    // Update button text with the fetched username
    setText(`Loaded: ${username}`);
  };

  // Render a button that displays dynamic text
  return <button onClick={handleClick}>{text}</button>;
};

// Export the component for use in other files
export default LoadButton;
