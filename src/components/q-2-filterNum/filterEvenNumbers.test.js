// Import the filterEvenNumbers function from the file
const filterEvenNumbers = require("./filterEvenNumbers");

// Group related tests for filterEvenNumbers
describe("filterEvenNumbers", () => {
  // Test: mixed array of odd and even numbers
  test("returns only even numbers from mixed array", () => {
    expect(filterEvenNumbers([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
  });

  // Test: array with only odd numbers
  test("returns empty array when only odd numbers are provided", () => {
    expect(filterEvenNumbers([1, 3, 5, 7])).toEqual([]);
  });

  // Test: array with only even numbers
  test("returns all numbers when only even numbers are provided", () => {
    expect(filterEvenNumbers([2, 4, 6, 8])).toEqual([2, 4, 6, 8]);
  });

  // Test: empty array input
  test("returns empty array for empty input array", () => {
    expect(filterEvenNumbers([])).toEqual([]);
  });
});
