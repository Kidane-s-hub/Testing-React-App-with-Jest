// Import React so JSX can be used
import React from "react";

// Functional component that receives props
const Login = ({ isLoggedIn }) => {
  // Conditional rendering using a ternary operator
  // If isLoggedIn is true, show "Welcome back!"
  // Otherwise, show "Please log in."
  return <div>{isLoggedIn ? "Welcome back!" : "Please log in."}</div>;
};

// Export the component for use in other files
export default Login;
