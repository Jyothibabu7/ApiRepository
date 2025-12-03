import React, { useContext } from "react";
import { UserContext } from "./context/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);

  return (
    <div>
      <h2>User Profile</h2>
      <p>Name: {user.name}</p>
      <p>Age : {user.age}</p>
      <p>City: {user.city}</p>
    </div>
  );
};

export default Profile;
