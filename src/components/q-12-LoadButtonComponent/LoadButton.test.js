// Import testing utilities
import { render, screen, fireEvent } from "@testing-library/react";

// Import component
import LoadButton from "./LoadButton";

// Test: loads username successfully
test("initial text and loads username on click", async () => {
  // Mock async fetch function
  const mockFetch = jest.fn().mockResolvedValue("Alice");

  // Render the button with mock fetch
  render(<LoadButton fetchUsername={mockFetch} />);

  // Verify initial button text
  const button = screen.getByText("Click to load.");
  expect(button).toBeInTheDocument();

  // Simulate click
  fireEvent.click(button);

  // Verify mock function was called
  expect(mockFetch).toHaveBeenCalledTimes(1);

  // Wait for button to display loaded username
  const loadedButton = await screen.findByText("Loaded: Alice");
  expect(loadedButton).toBeInTheDocument();
});

// Test: fetch fails and shows error
test("shows error if fetch fails", async () => {
  // Mock fetch function that rejects
  const mockFetch = jest.fn().mockRejectedValue(new Error("API Error"));

  // Render button
  render(<LoadButton fetchUsername={mockFetch} />);

  // Simulate click
  const button = screen.getByText("Click to load.");
  fireEvent.click(button);

  // Wait for button to display error
  const errorButton = await screen.findByText("Loaded: Error");
  expect(errorButton).toBeInTheDocument();
});
