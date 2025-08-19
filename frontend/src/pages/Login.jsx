// import { useState } from "react";
// import API from "../api";
// import { useNavigate } from "react-router-dom";
// import React from "react";

// export default function Login() {
//   const [form, setForm] = useState({ email:"", password:"" });
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await API.post("/auth/login", form);
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       if (res.data.user.role === "admin") navigate("/admin");
//       else navigate("/user");
//     } catch (err) {
//       alert(err.response.data.error);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96 space-y-4">
//         <h2 className="text-2xl font-bold">Login</h2>
//         <input className="w-full border p-2" placeholder="Email"
//           onChange={(e)=>setForm({...form, email:e.target.value})}/>
//         <input type="password" className="w-full border p-2" placeholder="Password"
//           onChange={(e)=>setForm({...form, password:e.target.value})}/>
//         <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
//       </form>
//     </div>
//   );
// }
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import React from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // redirect based on role
      if (res.data.user.role === "admin") navigate("/admin");
      else navigate("/user");
    } catch (err) {
      alert(err?.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96 space-y-4">
        <h2 className="text-2xl font-bold">Login</h2>
        <input className="w-full border p-2" placeholder="Email"
          onChange={(e)=>setForm({...form, email:e.target.value})}/>
        <input type="password" className="w-full border p-2" placeholder="Password"
          onChange={(e)=>setForm({...form, password:e.target.value})}/>
        <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
      </form>
    </div>
  );
}
