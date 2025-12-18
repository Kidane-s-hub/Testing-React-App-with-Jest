const calculator = require("./calculator");

describe("Simple Calculator", () => {
  test("adds two numbers", () => {
    expect(calculator.add(2, 3)).toBe(5);
  });

  test("subtracts two numbers", () => {
    expect(calculator.subtract(10, 4)).toBe(6);
  });

  test("multiplies two numbers", () => {
    expect(calculator.multiply(3, 5)).toBe(15);
  });

  test("divides two numbers", () => {
    expect(calculator.divide(20, 4)).toBe(5);
  });

  test("throws error when dividing by zero", () => {
    expect(() => calculator.divide(10, 0)).toThrow(
      "Division by zero is not allowed"
    );
  });
});
