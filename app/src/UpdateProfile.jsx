import React, { useContext } from "react";
import { UserContext } from "./context/UserContext";

const UpdateProfile = () => {
  const { setUser } = useContext(UserContext);

  const update = () => {
    setUser({
      name: "Updated Name",
      age: 30,
      city: "Hyderabad"
    });
  };

  return <button onClick={update}>Update User</button>;
};

export default UpdateProfile;
