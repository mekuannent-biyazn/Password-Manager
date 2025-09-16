import React, { useEffect, useState } from "react";
import axios from "axios";

const UserDashboard = () => {
  const [vaultItems, setVaultItems] = useState([]); // State for vault items
  const [newItem, setNewItem] = useState({ title: "", username: "", password: "" }); // State for new item
  const [error, setError] = useState(""); // State for error messages

  // Fetch vault items on component mount
  useEffect(() => {
    const fetchVaultItems = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("http://localhost:5000/api/password", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setVaultItems(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch vault items");
      }
    };

    fetchVaultItems();
  }, []);

  // Handle creating a new vault item
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/password", newItem, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Vault item created successfully!");
      setNewItem({ title: "", username: "", password: "" }); // Reset form
      window.location.reload(); // Refresh the page to show the new item
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create vault item");
    }
  };

  // Handle deleting a vault item
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/password/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Vault item deleted successfully!");
      setVaultItems(vaultItems.filter((item) => item.id !== id)); // Remove item from state
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete vault item");
    }
  };

  return (
    <div className="dashboard-container">
      <h2>Your Password Vault</h2>
      {error && <p className="error">{error}</p>}

      {/* Form to create a new vault item */}
      <form onSubmit={handleCreate}>
        <h3>Add New Vault Item</h3>
        <input
          type="text"
          placeholder="Title"
          value={newItem.title}
          onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Username"
          value={newItem.username}
          onChange={(e) => setNewItem({ ...newItem, username: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={newItem.password}
          onChange={(e) => setNewItem({ ...newItem, password: e.target.value })}
          required
        />
        <button type="submit">Add Item</button>
      </form>

      {/* List of vault items */}
      <ul>
        {vaultItems.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong>: {item.username}
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDashboard;