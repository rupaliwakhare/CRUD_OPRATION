import React from "react";

const UserList = ({ setEditUser, deleteUser, users }) => {
  return (
    <div>
      <h2>User List</h2>
      {users.length === 0 ? (
        <p>No Users Found</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name}
              {user.email}
              {user.password}
              {/* <br /> */}
              <button onClick={() => setEditUser(user)}>Edit</button>
              <button onClick={() => deleteUser(user.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;
