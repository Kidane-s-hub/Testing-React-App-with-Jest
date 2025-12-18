// Import utilities for rendering, querying the DOM, and firing events
import { render, screen, fireEvent } from "@testing-library/react";

// Import the Counter component
import Counter from "./Counter";

// Test that the counter starts at 0
test("initial count is 0", () => {
  // Render the Counter component
  render(<Counter />);

  // Verify the initial count is displayed
  expect(screen.getByText("Count: 0")).toBeInTheDocument();
});

// Test that clicking the button increments the count by 5
test("increments count by 5 when button is clicked", () => {
  // Render the Counter component
  render(<Counter />);

  // Find the increment button
  const button = screen.getByText("Increment");

  // Simulate a click event
  fireEvent.click(button);

  // Verify the updated count is displayed
  expect(screen.getByText("Count: 5")).toBeInTheDocument();
});
