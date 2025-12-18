// Import React and useState hook
import React, { useState } from "react";

// SignupForm component receives a handleSubmit function as prop
const SignupForm = ({ handleSubmit }) => {
  // State to store the email input value
  const [email, setEmail] = useState("");

  // Function called when form is submitted
  const onSubmit = (e) => {
    // Prevent default form behavior (page reload)
    e.preventDefault();

    // Call the parent-provided handleSubmit function with the email
    handleSubmit(email);
  };

  // Render the form
  return (
    <form onSubmit={onSubmit}>
      {/* Email input field */}
      <input
        type="email"
        placeholder="Enter email"
        value={email} // Controlled input tied to state
        onChange={(e) => setEmail(e.target.value)} // Update state on typing
      />

      {/* Submit button */}
      <button type="submit">Submit</button>
    </form>
  );
};

// Export the component
export default SignupForm;
