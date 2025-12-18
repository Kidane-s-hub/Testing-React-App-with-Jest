// Import React (needed to use JSX)
import React from "react";

// Functional component that accepts a "title" prop
const Header = ({ title }) => {
  // Render the title inside an h1 element
  return <h1>{title}</h1>;
};

// Export the component to use it in other files
export default Header;
