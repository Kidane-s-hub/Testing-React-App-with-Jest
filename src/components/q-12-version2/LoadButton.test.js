import { render, screen, fireEvent } from "@testing-library/react";
import LoadButton from "./LoadButton";
import * as api from "./api"; // Import everything that is exported from ./api and group it into an object called api.

// Mock the API module
jest.mock("./api");

test("LoadButton loads and displays username", async () => {
  // Arrange: mock API response
  api.fetchUsername.mockResolvedValue("alice");

  // Render component
  render(<LoadButton />);

  // Assert initial text
  const button = screen.getByRole("button");
  expect(button).toHaveTextContent("Click to load");

  // Act: click the button
  fireEvent.click(button);

  // Assert updated text after async call
  expect(await screen.findByText("Loaded: alice")).toBeInTheDocument();
});
