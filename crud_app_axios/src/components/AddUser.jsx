import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:3000/users";

const AddUser = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, { name });
    navigate("/");
  };


  return (
    <div className="card p-4">
      <h3>Add User</h3>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button className="btn btn-primary">Add</button>
      </form>
    </div>
  );
};

export default AddUser;
