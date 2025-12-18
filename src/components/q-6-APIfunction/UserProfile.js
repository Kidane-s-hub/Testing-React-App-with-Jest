// Import React and necessary hooks
import React, { useEffect, useState } from "react";

// Import fetchUser function from api.js
import { fetchUser } from "./Api";

// Component to display user profile
const UserProfile = ({ userId }) => {
  // State to store fetched user data
  const [user, setUser] = useState(null);

  // State to track loading
  const [loading, setLoading] = useState(true);

  // useEffect runs when component mounts or userId changes
  useEffect(() => {
    // Fetch user data by ID
    fetchUser(userId).then((data) => {
      // Update state with fetched user
      setUser(data);

      // Set loading to false after data is fetched
      setLoading(false);
    });
  }, [userId]); // Dependency array ensures effect runs when userId changes

  // Show loading message while fetching
  if (loading) {
    return <p>Loading...</p>;
  }

  // Render user details once loaded
  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

// Export component for use in other files
export default UserProfile;
