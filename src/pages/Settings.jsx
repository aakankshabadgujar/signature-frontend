import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Settings() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://signature-backend-xd2y.onrender.com/me", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setUser(res.data));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">⚙ Settings</h1>

      {user && (
        <div className="bg-white p-6 rounded-xl shadow w-96">
          <p><strong>User ID:</strong> {user.id}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      )}
    </div>
  );
}
