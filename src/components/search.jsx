import React, { useEffect, useState } from "react";

function SearchUserList() {
  const [users, setUsers] = useState([]);      // original data
  const [search, setSearch] = useState("");    // search text
  const [filtered, setFiltered] = useState([]); // filtered list

  // Fetch data once
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setFiltered(data); // initially show all users
      });
  }, []);

  // Filter when search value changes
  useEffect(() => {
    const result = users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, users]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search User List</h2>

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginBottom: "20px"
        }}
      />

      <ul>
        {filtered.length > 0 ? (
          filtered.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))
        ) : (
          <p>No users found</p>
        )}
      </ul>
    </div>
  );
}

export default SearchUserList;
