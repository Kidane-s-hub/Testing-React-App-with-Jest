// This function takes an array of numbers as input
function filterEvenNumbers(numbers) {
  // The filter method creates a new array
  // It keeps only the numbers that satisfy the condition
  return numbers.filter((num) => {
    // Check if the number is even
    // If num divided by 2 has no remainder, it's even
    return num % 2 === 0;
  });
}

// Export the function so it can be used in other files (e.g., test files)
module.exports = filterEvenNumbers;
