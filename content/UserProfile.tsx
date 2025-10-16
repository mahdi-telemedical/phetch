import React, { useState, useEffect } from "react";

export default function UserProfile(props) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        const response = await fetch("https://api.example.com/users/" + props.userId);
        const data = await response.json();
        setUser(data);
        setName(data.name);
        setEmail(data.email);
        setLoading(false);
    };

    const handleSave = async () => {
        const response = await fetch("https://api.example.com/users/" + props.userId, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: name,
                email: email,
            }),
        });
        const data = await response.json();
        setUser(data);
        setEditing(false);
    };

    const handleDelete = async () => {
        if (confirm("Are you sure?")) {
            await fetch("https://api.example.com/users/" + props.userId, {
                method: "DELETE",
            });
            props.onDelete();
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div style={{ padding: "20px", border: "1px solid #ccc", margin: "10px" }}>
            <h2 style={{ color: "#333", fontSize: "24px" }}>User Profile</h2>

            {!editing ? (
                <div>
                    <p style={{ marginBottom: "10px" }}>
                        <strong>Name:</strong> {user.name}
                    </p>
                    <p style={{ marginBottom: "10px" }}>
                        <strong>Email:</strong> {user.email}
                    </p>
                    <p style={{ marginBottom: "10px" }}>
                        <strong>Status:</strong> {user.active ? "Active" : "Inactive"}
                    </p>

                    <button
                        onClick={() => setEditing(true)}
                        style={{
                            padding: "10px 20px",
                            marginRight: "10px",
                            backgroundColor: "#007bff",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        Edit
                    </button>

                    <button
                        onClick={handleDelete}
                        style={{
                            padding: "10px 20px",
                            backgroundColor: "#dc3545",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        Delete
                    </button>
                </div>
            ) : (
                <div>
                    <div style={{ marginBottom: "15px" }}>
                        <label style={{ display: "block", marginBottom: "5px" }}>Name:</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={{ width: "100%", padding: "8px", border: "1px solid #ddd" }}
                        />
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={{ display: "block", marginBottom: "5px" }}>Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ width: "100%", padding: "8px", border: "1px solid #ddd" }}
                        />
                    </div>

                    <button
                        onClick={handleSave}
                        style={{
                            padding: "10px 20px",
                            marginRight: "10px",
                            backgroundColor: "#28a745",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        Save
                    </button>

                    <button
                        onClick={() => setEditing(false)}
                        style={{
                            padding: "10px 20px",
                            backgroundColor: "#6c757d",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        Cancel
                    </button>
                </div>
            )}
        </div>
    );
}
