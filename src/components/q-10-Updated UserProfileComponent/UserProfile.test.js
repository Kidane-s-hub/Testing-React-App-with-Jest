// Import testing utilities
import { render, screen } from "@testing-library/react";

// Import component
import UserProfile from "./UserProfile";

// Import everything from API module
import * as api from "./Api";

// Mock the API module
jest.mock("./Api");

// Test: shows error message when fetchUser fails
test("renders error message when fetchUser fails", async () => {
  // Mock fetchUser to reject the promise
  api.fetchUser.mockImplementation(() =>
    Promise.reject(new Error("API Error"))
  );

  // Render the component
  render(<UserProfile userId={1} />);

  // Wait for error message and verify
  const errorMessage = await screen.findByText("Error loading user.");
  expect(errorMessage).toBeInTheDocument();
});

// Test: renders user details when fetchUser succeeds
test("renders user details when fetchUser succeeds", async () => {
  // Mock fetchUser to resolve with fake user data
  api.fetchUser.mockImplementation(() =>
    Promise.resolve({ name: "Jane Doe", email: "jane@example.com" })
  );

  // Render the component
  render(<UserProfile userId={1} />);

  // Wait for user details and verify
  expect(await screen.findByText("Name: Jane Doe")).toBeInTheDocument();
  expect(
    await screen.findByText("Email: jane@example.com")
  ).toBeInTheDocument();
});
