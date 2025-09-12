import { useState, useEffect } from "react";
import "./App.css";
import UserForm from "./component/UserForm";
import UserList from "./component/UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("http://localhost:3000/users");
      const data = await res.json();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  const addUser = async (user) => {
    const res = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    const newUser = await res.json();
    setUsers([...users, newUser]);
  };

  const updatedUser = async (user) => {
    const res = await fetch(`http://localhost:3000/users/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    const updated = await res.json();
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
    setEditUser(null);
  };

  const deleteUser = async (id) => {
    await fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    });
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="App">
      <h1>CRUD OPERATION</h1>
      <UserForm
        addUser={addUser}
        updatedUser={updatedUser}
        editUser={editUser}
      />
      <UserList
        users={users}
        setEditUser={setEditUser}
        deleteUser={deleteUser}
      />
    </div>
  );
}

export default App;
