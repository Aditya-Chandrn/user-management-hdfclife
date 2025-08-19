import { useState } from "react";
import UserList from "./UserList";
import AddUserForm from "./AddUserForm";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "Editor" },
  ]);

  return (
    <div className="min-h-screen p-6 px-[30%]">
      <h1 className="text-2xl font-bold mb-4 text-center">
        User Management App
      </h1>
      <AddUserForm setUsers={setUsers} />
      <UserList users={users} setUsers={setUsers} />
    </div>
  );
}

export default App;
