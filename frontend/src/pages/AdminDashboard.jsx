// import { useEffect, useState } from "react";
// import API from "../api";
// import React from "react";

// export default function AdminDashboard() {
//   const [softwareList, setSoftwareList] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [form, setForm] = useState({ name:"", description:"", url:"" });
//   const [grantForm, setGrantForm] = useState({ userId:"", softwareId:"" });

//   const fetchData = async () => {
//     const res = await API.get("/admin/software");
//     setSoftwareList(res.data);
//     const resUsers = await API.get("/auth/users");
//     setUsers(resUsers.data);
//   };

//   useEffect(() => { fetchData(); }, []);

//   const addSoftware = async (e) => {
//     e.preventDefault();
//     await API.post("/admin/software", form);
//     setForm({ name:"", description:"", url:"" });
//     fetchData();
//   };

//   const grantAccess = async (e) => {
//     e.preventDefault();
//     await API.post("/admin/grant", grantForm);
//     fetchData();
//   };

//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-2xl font-bold">Admin Dashboard</h1>

//       {/* Add Software */}
//       <form onSubmit={addSoftware} className="bg-white p-4 rounded shadow space-y-2">
//         <h2 className="font-semibold">Add Software</h2>
//         <input className="w-full border p-2" placeholder="Name"
//           value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
//         <input className="w-full border p-2" placeholder="Description"
//           value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})}/>
//         <input className="w-full border p-2" placeholder="URL"
//           value={form.url} onChange={(e)=>setForm({...form, url:e.target.value})}/>
//         <button className="bg-blue-600 text-white px-3 py-1 rounded">Add</button>
//       </form>

//       {/* Grant Access */}
//       <form onSubmit={grantAccess} className="bg-white p-4 rounded shadow space-y-2">
//         <h2 className="font-semibold">Grant Access</h2>
//         <select className="w-full border p-2"
//           onChange={(e)=>setGrantForm({...grantForm, userId:e.target.value})}>
//           <option value="">Select User</option>
//           {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
//         </select>
//         <select className="w-full border p-2"
//           onChange={(e)=>setGrantForm({...grantForm, softwareId:e.target.value})}>
//           <option value="">Select Software</option>
//           {softwareList.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
//         </select>
//         <button className="bg-green-600 text-white px-3 py-1 rounded">Grant</button>
//       </form>

//       {/* Software List */}
//       <div>
//         <h2 className="font-semibold mb-2">All Software</h2>
//         <div className="grid grid-cols-2 gap-4">
//           {softwareList.map(s => (
//             <div key={s._id} className="bg-white p-4 rounded shadow">
//               <h2 className="font-semibold">{s.name}</h2>
//               <p className="text-sm">{s.description}</p>
//               <p className="text-xs text-gray-500">Assigned Users: {s.assignedUsers}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import API from "../api";
import React from "react";

export default function AdminDashboard() {
  const [softwareList, setSoftwareList] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", url: "" });
  const [grantForm, setGrantForm] = useState({ userId: "", softwareId: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch users + software
  const fetchData = async () => {
    try {
      setLoading(true);
      const [resSoftware, resUsers] = await Promise.all([
        API.get("/admin/software"),
        API.get("/auth/users"),
      ]);
      setSoftwareList(resSoftware.data);
      setUsers(resUsers.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Add new software
  const addSoftware = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/software", form);
      setForm({ name: "", description: "", url: "" });
      fetchData();
    } catch (err) {
      alert("Failed to add software");
    }
  };

  // ✅ Grant software access
  const grantAccess = async (e) => {
    e.preventDefault();
    if (!grantForm.userId || !grantForm.softwareId) {
      return alert("Select user and software first");
    }
    try {
      await API.post("/admin/grant", grantForm);
      setGrantForm({ userId: "", softwareId: "" });
      fetchData();
    } catch (err) {
      alert("Failed to grant access");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Add Software */}
      <form
        onSubmit={addSoftware}
        className="bg-white p-4 rounded shadow space-y-2"
      >
        <h2 className="font-semibold">Add Software</h2>
        <input
          className="w-full border p-2"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="w-full border p-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          className="w-full border p-2"
          placeholder="URL"
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
        />
        <button className="bg-blue-600 text-white px-3 py-1 rounded">
          Add
        </button>
      </form>

      {/* Grant Access */}
      <form
        onSubmit={grantAccess}
        className="bg-white p-4 rounded shadow space-y-2"
      >
        <h2 className="font-semibold">Grant Access</h2>
        <select
          className="w-full border p-2"
          value={grantForm.userId}
          onChange={(e) => setGrantForm({ ...grantForm, userId: e.target.value })}
        >
          <option value="">Select User</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} ({u.email})
            </option>
          ))}
        </select>
        <select
          className="w-full border p-2"
          value={grantForm.softwareId}
          onChange={(e) =>
            setGrantForm({ ...grantForm, softwareId: e.target.value })
          }
        >
          <option value="">Select Software</option>
          {softwareList.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>
        <button className="bg-green-600 text-white px-3 py-1 rounded">
          Grant
        </button>
      </form>

      {/* Software List */}
      <div>
        <h2 className="font-semibold mb-2">All Software</h2>
        <div className="grid grid-cols-2 gap-4">
          {softwareList.map((s) => (
            <div key={s._id} className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold">{s.name}</h2>
              <p className="text-sm">{s.description}</p>
              <p className="text-xs text-gray-500">
                Assigned Users:{" "}
                {s.assignedUsers && s.assignedUsers.length > 0
                  ? s.assignedUsers
                      .map(
                        (id) => users.find((u) => u._id === id)?.name || "Unknown"
                      )
                      .join(", ")
                  : "None"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
