import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Updated Count:", count);
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

function InputLogger() {
  const [text, setText] = useState("");

  useEffect(() => {
    console.log("Typed:", text);
  }, [text]);

  return (
    <input
      type="text"
      placeholder="Type something…"
      onChange={(e) => setText(e.target.value)}
    />
  );
}

function MountedLog() {
  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  return <h3>Mounted Log Component</h3>;
}

function TitleCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Increase Count
    </button>
  );
}

function FetchUsers() {
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => console.log(data));
  }, []);

  return <h3>Check Console for Users</h3>;
}

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

function FetchOnClick() {
  const [users, setUsers] = useState([]);

  const fetchData = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  };

  return (
    <div>
      <button onClick={fetchData}>Load Users</button>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h2>Timer: {count}</h2>;
}

function ToggleText() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        Toggle Paragraph
      </button>

      {visible && <p>This is a paragraph.</p>}
    </div>
  );
}

function SearchFilter() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  useEffect(() => {
    setFiltered(
      users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, users]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search users…"
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

function FetchOnEffectClick() {
  const [load, setLoad] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (load) {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data));
    }
  }, [load]);

  return (
    <div>
      <button onClick={() => setLoad(true)}>Fetch Data</button>

      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

function LoadingExample() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      {loading ? (
        <h3>Loading...</h3>
      ) : (
        users.map(user => <p key={user.id}>{user.name}</p>)
      )}
    </div>
  );
}

export default Counter;
export {
  InputLogger,
  TitleCounter,
  FetchUsers,
  UserList,
  FetchOnClick,
  Timer,
  ToggleText,
  SearchFilter,
  FetchOnEffectClick,
  LoadingExample,
  MountedLog
};
