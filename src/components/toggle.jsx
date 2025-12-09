import React, { useEffect, useState } from "react";

function ToggleApiData() {
  const [visible, setVisible] = useState(false);
  const [users, setUsers] = useState([]);

  // Fetch data when visible becomes true
  useEffect(() => {
    if (visible && users.length === 0) {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data));
    }
  }, [visible, users.length]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Toggle API Data</h2>

      <button
        onClick={() => setVisible(!visible)}
        style={{ padding: "10px", marginBottom: "20px" }}
      >
        {visible ? "Hide Users" : "Show Users"}
      </button>

      {visible && (
        <ul>
          {users.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ToggleApiData;
