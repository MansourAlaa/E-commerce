"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/resetPassword", {
        method: "PUT", 
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          newPassword,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Password changed successfully ✅");
        router.push("/login");
      } else {
        setMessage(`❌ خطأ: ${data.message || "Try again"}`);
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        setMessage(`${error.message} ⚠️`);
      } else {
        setMessage("Problem connecting to the server ⚠️");
      }
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded-2xl bg-white">
      <h1 className="text-2xl font-bold mb-4">Reset your account password</h1>
      <form onSubmit={handleResetPassword} className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="p-2 border rounded-lg"
        />
        <input
          type="password"
          placeholder="Your New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          className="p-2 border rounded-lg"
        />
        <button
          type="submit"
          className="bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition cursor-pointer"
        >
          Reset Now
        </button>
      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}
