// Import the React Test Renderer
import renderer from "react-test-renderer";

// Import the Header component
import Header from "./Header";

// Snapshot test for Header component
test("matches snapshot", () => {
  // Render the Header component with a title prop
  const tree = renderer.create(<Header title="My App" />).toJSON();

  // Compare rendered output to saved snapshot. If the output changes, the test will fail, signaling unexpected changes in UI
  expect(tree).toMatchSnapshot();
});
