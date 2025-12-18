// Function to fetch a user by ID from the JSONPlaceholder API
export const fetchUser = (userId) => {
  // Make a GET request to the user endpoint
  return (
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      // Convert the response to JSON
      .then((res) => res.json())
  );
};
