"use client";

import { useEffect, useState } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
    console.log("Component Rendered");

  useEffect(() => {
      console.log("useeffect running");
    async function fetchUsers() {
      const response = await fetch( "/api/users");

      const data = await response.json();

      setUsers(data);
    }

    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users List</h1>

      {users.map((user: any) => (
        <p key={user.id}>{user.name}</p>
      ))}   
    </div>
  );
}