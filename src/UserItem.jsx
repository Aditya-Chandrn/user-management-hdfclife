import React, { useState } from "react";
import EditUserForm from "./EditUserForm";

export const UserItem = ({ user, index, users, setUsers }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow">
      {isEditing ? (
        <EditUserForm
          index={index}
          users={users}
          setUsers={setUsers}
          setIsEditing={setIsEditing}
        />
      ) : (
        <>
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-600">{user.role}</p>
          </div>
          <div className="space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default UserItem;
