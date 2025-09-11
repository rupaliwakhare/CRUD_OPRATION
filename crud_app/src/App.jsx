import { useState, useEffect } from "react";
import "./App.css";
import UserForm from "./component/UserForm";
import UserList from "./component/UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    const data = async () => {
      const res = await fetch("http://localhost:3000/users");
      const userdata = await res.json();
      setUsers(userdata);
    };
   
    data()
  }, []);

  const addUser = async (user) => {
    const res = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    let newUser = await res.json();
    setUsers([...users, newUser]);
  };

  const updateedUser = async (updateUsers) => {
    const res = await fetch(`http://localhost:3000/users/${updateedUsers.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateUsers),
    });


    let updatenewUser = await res.json();
    setUsers(users.map((u) => (u.id === updatenewUser.id ? updatenewUser : u)));
    setEditUser(null);
  };

  const deleteUser = async (id) => {
   let res =  await fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    });

    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <>
      <h1>CRUD OPERATION</h1>
      <br /><br />
      <UserForm 
      addUser={addUser}
       updateedUser={updateedUser}
        editUser={editUser}
         />


      <UserList
        users={users}
        setEditUser={setEditUser}
        deleteUser={deleteUser}
      />
    </>
  );
}

export default App;
