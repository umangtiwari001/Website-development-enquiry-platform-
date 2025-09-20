import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";



export const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authorizationToken } = useAuth();

  const [data, setData] = useState({
    username: "",
    email: "",
    phone: "",
    isAdmin: false,
  });

  // Fetch user details by ID
  const getUserData = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${id}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${authorizationToken}`,
        },
      });
      const user = await res.json();
      setData({
        username: user.username,
        email: user.email,
        phone: user.phone,
        isAdmin: user.isAdmin,
      });
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  useEffect(() => {
    getUserData();
  }, [id]);

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setData({
      ...data,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Submit updated user data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/update/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: authorizationToken,
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok) {
        alert("User updated successfully!");
        navigate("/admin/users"); // redirect to users list
      } else {
        alert(result.message || "Failed to update user");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container edit-user">
       <h2>Edit User</h2> 
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="username"
            value={data.username}
            onChange={handleInput}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleInput}
            required
          />
        </div>
        <div>
          <label>Phone:</label>
          <input
            type="text"
            name="phone"
            value={data.phone}
            onChange={handleInput}
            required
          />
        </div>
        <div>
          <label>Is Admin:</label>
          <input
            type="checkbox"
            name="isAdmin"
            checked={data.isAdmin}
            onChange={handleInput}
          />
        </div>
        <button type="submit">Update User</button>
      </form>
    </div>
  );
};
