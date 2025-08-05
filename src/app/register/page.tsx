"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "@/lib/axios";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
  });
  const [err, setErr] = useState("");

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await axios.post("/auth/register", form);
      router.push("/login");
    } catch (error: any) {
      setErr(error?.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-bold">Register</h1>
        <input
          name="fullname"
          placeholder="Full Name"
          required
          className="input input-bordered w-full"
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone"
          required
          className="input input-bordered w-full"
          onChange={handleChange}
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="input input-bordered w-full"
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="input input-bordered w-full"
          onChange={handleChange}
        />
        <button className="btn btn-primary w-full" type="submit">
          Register
        </button>
        {err && <p className="text-red-500">{err}</p>}
      </form>
    </main>
  );
}
