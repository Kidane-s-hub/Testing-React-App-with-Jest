// Import React and the useState hook
import React, { useState } from "react";

// Functional component for a counter
const Counter = () => {
  // Declare state variable "count"
  // count starts at 0
  // setCount is used to update the count
  const [count, setCount] = useState(0);

  // Function that increases the count by 5
  const increment = () => {
    // Update state by adding 5 to the current count
    setCount(count + 5);
  };

  // Render the counter UI
  return (
    <div>
      {/* Display the current count */}
      <p>Count: {count}</p>

      {/* Button that calls increment when clicked */}
      <button onClick={increment}>Increment</button>
    </div>
  );
};

// Export the component for use in other files
export default Counter;
