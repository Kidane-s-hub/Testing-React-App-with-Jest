// Function to fetch a user by ID from JSONPlaceholder API
export const fetchUser = (userId) => {
  // Fetch user data from API endpoint
  return (
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      // Convert response to JSON
      .then((res) => res.json())
  );
};
