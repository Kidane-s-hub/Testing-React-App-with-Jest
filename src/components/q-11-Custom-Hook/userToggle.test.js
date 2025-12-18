// Import renderHook and act for testing hooks
import { renderHook, act } from "@testing-library/react-hooks";
import userToggle from "./userToggle";

// Test toggle behavior
test("starts with false and toggles correctly", () => {
  const { result } = renderHook(() => userToggle());

  // Initial state
  expect(result.current[0]).toBe(false);

  // Toggle to true
  act(() => {
    result.current[1](); // call toggle
  });
  expect(result.current[0]).toBe(true);

  // Toggle back to false
  act(() => {
    result.current[1]();
  });
  expect(result.current[0]).toBe(false);
});
