// Import React and useState
import React, { useState } from "react";

// LoadButton component accepts fetchUsername function as a prop
const LoadButton = ({ fetchUsername }) => {
  // State for storing username
  const [username, setUsername] = useState(null);

  // State for loading indicator
  const [loading, setLoading] = useState(false);

  // Function called on button click
  const handleClick = async () => {
    // Set loading to true
    setLoading(true);

    try {
      // Attempt to fetch username
      const name = await fetchUsername();

      // Set username on success
      setUsername(name);
    } catch (error) {
      // Set username to "Error" if fetch fails
      setUsername("Error");
    } finally {
      // Stop loading in any case
      setLoading(false);
    }
  };

  // Render button with dynamic text and disabled state
  return (
    <button onClick={handleClick} disabled={loading}>
      {username ? `Loaded: ${username}` : "Click to load."}
    </button>
  );
};

// Export component
export default LoadButton;
