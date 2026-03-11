import { useState } from "react";

export default function UserManagement() {

  const [showForm, setShowForm] = useState(false);
  const [role, setRole] = useState("User");

  return (
    <div style={{ padding: "40px" }}>

      <h1>Super Admin Panel</h1>

      {/* ACTION BUTTONS */}

      <div style={{ marginTop: "30px", display: "flex", gap: "20px" }}>

        <button
          onClick={() => {
            setRole("Admin");
            setShowForm(true);
          }}
        >
          Create Admin
        </button>

        <button
          onClick={() => {
            setRole("User");
            setShowForm(true);
          }}
        >
          Create User
        </button>

        <button onClick={() => setShowForm(false)}>
          View Users
        </button>

      </div>

      {/* CREATE USER FORM */}

      {showForm && (
        <div style={{ marginTop: "30px" }}>

          <h3>Create {role}</h3>

          <input
            placeholder="Name"
            style={{ display: "block", marginBottom: "10px" }}
          />

          <input
            placeholder="Email"
            style={{ display: "block", marginBottom: "10px" }}
          />

          <input
            placeholder="Password"
            type="password"
            style={{ display: "block", marginBottom: "10px" }}
          />

          <button>Create {role}</button>

        </div>
      )}

      {/* USERS TABLE */}

      {!showForm && (
        <div style={{ marginTop: "30px" }}>

          <h3>Users List</h3>

          <table border={1} cellPadding={10}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>John</td>
                <td>john@email.com</td>
                <td>Admin</td>
              </tr>

              <tr>
                <td>David</td>
                <td>david@email.com</td>
                <td>User</td>
              </tr>
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}
