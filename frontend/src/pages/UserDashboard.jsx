import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";

const UserDashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSoftware = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/user/software", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSoftware();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  if (!userData) return <p className="text-center mt-10 text-red-500">No data found</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
  Welcome, {userData?.user?.name || "User"}
</h1>


      <h2 className="text-xl mb-2">Your Software Access:</h2>
      {userData.allowedSoftware.length === 0 ? (
        <p>No software assigned yet.</p>
      ) : (
        <ul className="space-y-2">
          {userData.allowedSoftware.map((s) => (
            <li
              key={s._id}
              className="border p-3 rounded-lg shadow hover:bg-gray-50"
            >
              <h3 className="font-semibold">{s.name}</h3>
              <p className="text-sm text-gray-600">{s.description}</p>
              <a href={s.url} target="_blank" rel="noreferrer" className="text-blue-500 underline">
                Open Software
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserDashboard;
