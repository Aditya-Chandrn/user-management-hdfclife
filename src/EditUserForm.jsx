import React, { useState } from "react";

const EditUserForm = ({ index, users, setUsers, setIsEditing }) => {
  const [name, setName] = useState(users[index].name);
  const [role, setRole] = useState(users[index].role);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUsers = [...users];
    updatedUsers[index] = { ...updatedUsers[index], name, role };
    setUsers(updatedUsers);
    setIsEditing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 w-full">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded-lg flex-1"
      />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border p-2 rounded-lg flex-1"
      >
        <option value="Admin">Admin</option>
        <option value="Editor">Editor</option>
        <option value="User">User</option>
      </select>
      <button
        type="submit"
        className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        Save
      </button>
      <button
        type="button"
        onClick={() => setIsEditing(false)}
        className="px-3 py-1 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
      >
        Cancel
      </button>
    </form>
  );
};

export default EditUserForm;
