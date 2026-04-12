import { useState } from "react";
import axios from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Sending data:", form);

    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.password ||
      !form.confirmPassword
    ) {
      return toast.error("All fields required");
    }

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      await axios.post("/auth/register", form);
      toast.success("Registered successfully 🎉");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-green-400 via-blue-500 to-purple-500">
      
      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-lg p-10 rounded-2xl shadow-xl w-full max-w-md text-white"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Register ✨
        </h2>

        {/* NAME */}
        <div className="flex items-center bg-white/30 p-3 rounded mb-4">
          <FaUser className="mr-2" />
          <input
            placeholder="Name"
            className="bg-transparent outline-none w-full text-white placeholder-white"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        {/* EMAIL */}
        <div className="flex items-center bg-white/30 p-3 rounded mb-4">
          <FaEnvelope className="mr-2" />
          <input
            type="email"
            placeholder="Email"
            className="bg-transparent outline-none w-full text-white placeholder-white"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        {/* PHONE */}
        <div className="flex items-center bg-white/30 p-3 rounded mb-4">
          <FaPhone className="mr-2" />
          <input
            placeholder="Phone"
            className="bg-transparent outline-none w-full text-white placeholder-white"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center bg-white/30 p-3 rounded mb-4">
          <FaLock className="mr-2" />
          <input
            type={show ? "text" : "password"}
            placeholder="Password"
            className="bg-transparent outline-none w-full text-white placeholder-white"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <span onClick={() => setShow(!show)} className="cursor-pointer ml-2">
            {show ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="flex items-center bg-white/30 p-3 rounded mb-5">
          <FaLock className="mr-2" />
          <input
            type="password"
            placeholder="Confirm Password"
            className="bg-transparent outline-none w-full text-white placeholder-white"
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />
        </div>

        <button
          type="submit"
          className="w-full bg-white text-green-600 py-3 rounded font-semibold hover:scale-105 transition"
        >
          Register
        </button>

        <p className="text-sm text-center mt-5">
          Already have an account?{" "}
          <Link to="/" className="underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}