// Import testing utilities
import { render, screen, fireEvent } from "@testing-library/react";

// Import the SignupForm component
import SignupForm from "./SignupForm";

// Test: typing in input updates state
test("typing updates the input value", () => {
  // Render SignupForm with a mock handleSubmit function
  render(<SignupForm handleSubmit={jest.fn()} />);

  // Get the email input field by placeholder text
  const input = screen.getByPlaceholderText("Enter email");

  // Simulate typing in the input
  fireEvent.change(input, { target: { value: "test@example.com" } });

  // Assert that the input value matches what was typed
  expect(input.value).toBe("test@example.com");
});

// Test: form submission calls handleSubmit with correct value
test("form submission calls handleSubmit with correct email", () => {
  // Create a mock function to track submission
  const mockSubmit = jest.fn();

  // Render SignupForm with mock handleSubmit
  render(<SignupForm handleSubmit={mockSubmit} />);

  // Get input field and submit button
  const input = screen.getByPlaceholderText("Enter email");
  const button = screen.getByText("Submit");

  // Simulate typing in the input
  fireEvent.change(input, { target: { value: "test@example.com" } });

  // Simulate clicking the submit button
  fireEvent.click(button);

  // Expect handleSubmit to have been called with the typed email
  expect(mockSubmit).toHaveBeenCalledWith("test@example.com");
});
