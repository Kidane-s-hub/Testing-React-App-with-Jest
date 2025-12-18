// Import testing utilities
import { render, screen } from "@testing-library/react";

// Import the Notification component
import Notification from "./Notification";

// Test: displays the provided message
test("renders provided message", () => {
  // Render component with a message
  render(<Notification message="You have a new message!" />);

  // Verify that the message is displayed
  expect(screen.getByText("You have a new message!")).toBeInTheDocument();
});

// Test: displays default message when message is empty
test("renders default message when message is empty", () => {
  // Render component with empty string
  render(<Notification message="" />);

  // Verify that the default message is displayed
  expect(screen.getByText("No notifications.")).toBeInTheDocument();
});

// Test: displays default message when message prop is missing
test("renders default message when message prop is missing", () => {
  // Render component without passing message prop
  render(<Notification />);

  // Verify that the default message is displayed
  expect(screen.getByText("No notifications.")).toBeInTheDocument();
});
