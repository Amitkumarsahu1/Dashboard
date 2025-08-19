import { useState } from "react";
import API from "../api";
import React from "react";

export default function Register() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully, please login");
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96 space-y-4">
        <h2 className="text-2xl font-bold">Register</h2>
        <input className="w-full border p-2" placeholder="Name"
          onChange={(e)=>setForm({...form, name:e.target.value})}/>
        <input className="w-full border p-2" placeholder="Email"
          onChange={(e)=>setForm({...form, email:e.target.value})}/>
        <input className="w-full border p-2" placeholder="Phone"
          onChange={(e)=>setForm({...form, phone:e.target.value})}/>
        <input type="password" className="w-full border p-2" placeholder="Password"
          onChange={(e)=>setForm({...form, password:e.target.value})}/>
        <button className="w-full bg-blue-600 text-white py-2 rounded">Register</button>
      </form>
    </div>
  );
}
