import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const users = [
    {
      id: 1,
      name: "Priya",
      email: "priya@gmail.com",
      phone: "567798904",
      city: "Hyderabad",
      company: "Amazon",
    },
    {
      id: 2,
      name: "Reena",
      email: "reena@gmail.com",
      phone: "9878766453",
      city: "Bangalore",
      company: "Zoho",
    },
    {
      id: 3,
      name: "Dhruv",
      email: "dhruv@gmail.com",
      phone: "456688793",
      city: "Chennai",
      company: "TCS",
    },
    {
      id: 4,
      name: "Shyam",
      email: "shyam@gmail.com",
      phone: "57799844",
      city: "Pune",
      company: "Infosys",
    },
    {
      id: 5,
      name: "Shwetha",
      email: "shwetha@gmail.com",
      phone: "57799844",
      city: "chennai",
      company: "CRM",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">👥 User Directory</h1>

      <input
        type="text"
        placeholder="🔍 Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="user-list">
        {filteredUsers.map((user) => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>📧 {user.email}</p>
            <p>📞 {user.phone}</p>
            <p>🏙️ {user.city}</p>
            <p>🏢 {user.company}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
