// Import React and necessary hooks
import React, { useEffect, useState } from "react";

// Functional component that displays a list of users
const UserList = () => {
  // State to store the users fetched from the API
  // Initially an empty array
  const [users, setUsers] = useState([]);

  // useEffect runs after the component mounts
  // The empty dependency array [] ensures this runs only once
  useEffect(() => {
    // Fetch user data from the API
    fetch("https://jsonplaceholder.typicode.com/users")
      // Convert the response to JSON
      .then((res) => res.json())
      // Update state with the fetched user data
      .then((data) => setUsers(data));
  }, []);

  // Render a list of usernames
  return (
    <ul>
      {/* map() loops over an array and creates a new array by transforming each item. */}
      {users.map((user) => (
        // Each list item needs a unique key
        <li key={user.id}>{user.username}</li>
      ))}
    </ul>
  );
};

// Export the component so it can be used and tested
export default UserList;
