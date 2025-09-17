"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VerifyResetCode() {
  const [resetCode, setResetCode] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function handleVerifyCode(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resetCode }),
      });

      const data = await res.json();

      if (res.ok && data.status === "Success") {
        router.push("/resetPassword");
      } else {
        setMessage(`Error ❌: ${data.message || "The code is incorrect"}`);
      }
    }catch (error: unknown) {
      if (error instanceof Error) {
        setMessage(`${error.message} ⚠️`);
      } else {
        setMessage("Problem connecting to the server ⚠️");
      }
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded-2xl bg-white">
      <h1 className="text-2xl font-bold mb-4">please enter your verification code</h1>
      <form onSubmit={handleVerifyCode} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Code"
          value={resetCode}
          onChange={(e) => setResetCode(e.target.value)}
          required
          className="p-2 border rounded-lg"
        />
        <button
          type="submit"
          className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition cursor-pointer"
        >
          verify
        </button>
      </form>
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}
