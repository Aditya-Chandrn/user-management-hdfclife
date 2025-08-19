import React, { useState } from "react";

const AddUserForm = ({ setUsers }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Admin");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !role) return;

    setUsers((prev) => [...prev, { id: Date.now(), name: name.trim(), role }]);

    setName("");
    setRole("Admin");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 items-center justify-center bg-white p-4 rounded-lg shadow"
    >
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded-lg w-1/3"
      />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border p-2 rounded-lg w-1/3"
      >
        <option value="Admin">Admin</option>
        <option value="Editor">Editor</option>
        <option value="User">User</option>
      </select>
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        Add
      </button>
    </form>
  );
};

export default AddUserForm;
