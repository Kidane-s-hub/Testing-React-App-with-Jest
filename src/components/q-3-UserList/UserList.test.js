// Import utilities for rendering components and querying the DOM
import { render, screen } from "@testing-library/react";

// Import the component being tested
import UserList from "./UserList";

// Runs before each test
beforeEach(() => {
  // Mock the global fetch function
  // This prevents real API calls during testing
  global.fetch = jest.fn(() =>
    Promise.resolve({
      // Mock the json() method of the response
      json: () =>
        Promise.resolve([
          { id: 1, username: "Alice" },
          { id: 2, username: "Bob" },
        ]),
    })
  );
});

// Runs after each test
afterEach(() => {
  // Reset mocks to avoid test interference
  jest.resetAllMocks();
});

// Test case to verify usernames are rendered
test("renders usernames from mocked API", async () => {
  // Render the UserList component
  render(<UserList />);

  // Wait for usernames to appear in the DOM
  const alice = await screen.findByText("Alice");
  const bob = await screen.findByText("Bob");

  // Assert that both usernames are present
  expect(alice).toBeInTheDocument();
  expect(bob).toBeInTheDocument();
});
