// Import useState and useCallback hooks from React
import { useState, useCallback } from "react";

// Custom hook for toggling boolean values
const useToggle = (initialValue = false) => {
  // State to store the current value
  const [value, setValue] = useState(initialValue);

  // Function to toggle the value
  // useCallback ensures the function identity remains stable
  const toggle = useCallback(() => {
    setValue((prev) => !prev); // Flip the boolean value
  }, []);

  // Return the current value and toggle function as a tuple
  return [value, toggle];
};

// Export the hook
export default useToggle;
