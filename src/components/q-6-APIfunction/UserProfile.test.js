// Import testing utilities
import { render, screen } from "@testing-library/react";

// Import the component to test
import UserProfile from "./UserProfile";

// Import everything from the API module
import * as api from "./Api";

// Automatically mock the entire api module
jest.mock("./Api");

// Test: shows loading message initially
test("shows loading state initially", () => {
  // Mock fetchUser to never resolve (simulate loading)
  api.fetchUser.mockImplementation(() => new Promise(() => {}));

  // Render the component
  render(<UserProfile userId={1} />);

  // Expect the loading message to be in the document
  expect(screen.getByText("Loading...")).toBeInTheDocument();
});

// Test: renders user details after fetch
test("renders user details after fetch", async () => {
  // Mock fetchUser to return a resolved promise with user data
  api.fetchUser.mockImplementation(() =>
    Promise.resolve({
      name: "John Doe",
      email: "john@example.com",
    })
  );

  // Render the component
  render(<UserProfile userId={1} />);

  // Wait for user details to appear and verify them
  expect(await screen.findByText("Name: John Doe")).toBeInTheDocument();
  expect(
    await screen.findByText("Email: john@example.com")
  ).toBeInTheDocument();
});
