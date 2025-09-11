import React, {useState,useEffect}from 'react'

const UserForm = ({ addUser, updateedUser, editUser }) => {
  const [formData, setFromData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (editUser) {
      setFromData(editUser);
    }
  }, [editUser]);

  const handleChange = () => {
    setFromData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (editUser) {
      updateedUser(formData);
    } else {
      addUser(formData);
    }
    setFromData({ name: "", email: "", password: "" });
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="Enter name"
          onchange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          placeholder="Enter email"
          onchange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          value={formData.password}
          placeholder="Enter password"
          onchange={handleChange}
          required
        />

        <button type="submit">{editUser ? "Update" : "Add"}</button>
      </form>
    </div>
  );
};

export default UserForm
