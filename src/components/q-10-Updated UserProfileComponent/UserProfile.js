// Import React and hooks
import React, { useEffect, useState } from "react";

// Import fetchUser function
import { fetchUser } from "./Api";

// UserProfile component receives a userId prop
const UserProfile = ({ userId }) => {
  // State to store fetched user
  const [user, setUser] = useState(null);

  // State to track loading
  const [loading, setLoading] = useState(true);

  // State to track errors
  const [error, setError] = useState(false);

  // Fetch user data when component mounts or userId changes
  useEffect(() => {
    fetchUser(userId)
      .then((data) => {
        // Update user state and stop loading
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        // Set error state and stop loading if fetch fails
        setError(true);
        setLoading(false);
      });
  }, [userId]); // Re-run effect if userId changes

  // Conditional rendering
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading user.</p>;

  // Render user details
  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

// Export component
export default UserProfile;
