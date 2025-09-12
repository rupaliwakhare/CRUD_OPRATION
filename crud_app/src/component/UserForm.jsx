import React, { useState, useEffect } from "react";

const UserForm = ({ addUser, updatedUser, editUser }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (editUser) {
      setFormData(editUser);
    }
  }, [editUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (editUser) {
      updatedUser(formData);
    } else {
      addUser(formData);
    }
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={formData.name}
        placeholder="Enter name"
        onChange={handleChange}
        required
      />
      <br />
      <br />
      <input
        type="email"
        name="email"
        value={formData.email}
        placeholder="Enter email"
        onChange={handleChange}
        required
      />
      <br />
      <br />
      <input
        type="password"
        name="password"
        value={formData.password}
        placeholder="Enter password"
        onChange={handleChange}
        required
      />
      <br />
      <br />
      <button type="submit">{editUser ? "Update" : "Add"}</button>
    </form>
  );
};

export default UserForm;
