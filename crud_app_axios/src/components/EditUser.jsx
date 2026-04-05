import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API = "http://localhost:3000/users";

const EditUser = () => {
  const [name, setName] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API}/${id}`).then((res) => {
      setName(res.data.name);
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`${API}/${id}`,{name});
    navigate("/");
  };
  return (
    <div className="card p-4">
      <h3>Edit User</h3>
      <form action="" onSubmit={handleUpdate}>
        <input
          type="text"
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button className="btn btn-warning"> Update</button>
      </form>
    </div>
  );
};

export default EditUser;
