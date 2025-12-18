import logo from "./logo.svg";
import "./App.css";
const {
  add,
  subtract,
  multiply,
  divide,
} = require("./components/q-1-calculator/calculator");

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        Unit Testing React Applications with Jest - Practical Exercise
      </header>

      <div className="q1">
        <h4>1. Simple Calculator (JavaScript + Jest)</h4>
        <ul>
          <li>
            Write a simple calculator program in JavaScript that implements
            functions for addition, subtraction, multiplication, and division,
            where division throws an error when dividing by zero.
          </li>
          <li>
            Write a Jest unit test script to verify all arithmetic functions
            work correctly and that division by zero throws an error.
          </li>
        </ul>
        <p>Add: 5 + 3 = {add(5, 3)}</p>
        <p>Subtract: 5 - 3 = {subtract(5, 3)}</p>
        <p>Multiply: 5 × 3 = {multiply(5, 3)}</p>
        <p>Divide: 6 ÷ 3 = {divide(6, 3)}</p>
      </div>
    </div>
  );
}

export default App;
