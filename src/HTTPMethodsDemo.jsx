import { useState, useEffect } from "react";
import axios from "axios";

export default function HTTPMethodsDemo() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/users`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
        console.error(err);
      });
  }, []);

  // DELETE FUNCTION
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(() => {
          const filtered = data.filter(user => user.id !== id);
          setData(filtered);
        })
        .catch(err => console.error(err));
    }
  };

  // START EDIT
  const startEdit = (user) => {
    setEditingId(user.id);
    setEditName(user.name);
    setEditEmail(user.email);
  };

  // SAVE EDIT
  const saveEdit = () => {
    axios.put(`https://jsonplaceholder.typicode.com/users/${editingId}`, {
      name: editName,
      email: editEmail
    })
    .then(() => {
      const updated = data.map(user =>
        user.id === editingId ? { ...user, name: editName, email: editEmail } : user
      );
      setData(updated);
      setEditingId(null);
    })
    .catch(err => console.error(err));
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditEmail("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Table</h1>

      {loading && <p>Loading users...</p>}
      {error && <p>Error: {error}</p>}

      {!loading && !error && (
        <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#007bff", color: "#fff" }}>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>PHONE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {data.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  {editingId === user.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    user.name
                  )}
                </td>
                <td>
                  {editingId === user.id ? (
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                    />
                  ) : (
                    user.email
                  )}
                </td>
                <td>{user.phone}</td>
                <td>
                  {editingId === user.id ? (
                    <>
                      <button 
                        onClick={saveEdit}
                        style={{ marginRight: "10px", background: "green", color: "white" }}
                      >
                        Save
                      </button>
                      <button 
                        onClick={cancelEdit}
                        style={{ background: "gray", color: "white" }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => startEdit(user)}
                        style={{ marginRight: "10px", background: "blue", color: "white" }}
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        style={{ background: "red", color: "white" }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
} 