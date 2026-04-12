import { useState } from "react";
import axios from "../api/axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) return toast.error("Enter email");

    try {
      const res = await axios.post("/auth/forgot-password", { email });

      toast.success("Token generated");

      navigate("/reset-password", {
        state: { token: res.data.token },
      });
    } catch (err) {
      toast.error(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-500">
      
      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-lg p-10 rounded-2xl shadow-xl w-full max-w-md text-white"
      >
        <h2 className="text-2xl mb-6 text-center">
          Forgot Password
        </h2>

        <input
          type="email"
          placeholder="Enter email"
          className="w-full p-3 mb-5 rounded bg-white/30 outline-none placeholder-white"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="w-full bg-white text-purple-600 py-3 rounded font-semibold hover:scale-105 transition">
          Send
        </button>

        <p className="text-center mt-5">
          <Link to="/" className="underline">
            Back
          </Link>
        </p>
      </form>
    </div>
  );
}