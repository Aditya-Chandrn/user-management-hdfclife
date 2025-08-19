import React from "react";
import UserItem from "./UserItem";

const UserList = ({ users, setUsers }) => {
  return (
    <div className="mt-6 space-y-4">
      {users.length === 0 ? (
        <p className="text-gray-500 text-center">No users available.</p>
      ) : (
        users.map((user, index) => (
          <UserItem
            key={user.id}
            user={user}
            index={index}
            users={users}
            setUsers={setUsers}
          />
        ))
      )}
    </div>
  );
};

export default UserList;
