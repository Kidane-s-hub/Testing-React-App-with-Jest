// Import utilities for rendering and querying the DOM
import { render, screen } from "@testing-library/react";

// Import the Login component
import Login from "./Login";

// Test case: user is logged in
test("shows welcome message when user is logged in", () => {
  // Render the component with isLoggedIn set to true
  render(<Login isLoggedIn={true} />);

  // Check that the welcome message is displayed
  expect(screen.getByText("Welcome back!")).toBeInTheDocument();
});

// Test case: user is not logged in
test("shows login message when user is not logged in", () => {
  // Render the component with isLoggedIn set to false
  render(<Login isLoggedIn={false} />);

  // Check that the login message is displayed
  expect(screen.getByText("Please log in.")).toBeInTheDocument();
});
