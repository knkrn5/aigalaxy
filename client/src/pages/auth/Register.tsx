import React, { useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import { globalAxios } from "../../api/axios";
import { useAuthContext } from "../../contexts/AuthContext";

export default function Register() {
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const { authToaster } = useAuthContext();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      console.log("Register:", userData);
      const res = await globalAxios.post("/auth/register", userData);

      console.log(await res.data);
      authToaster(res.data.message || "Registration successful", "success");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.log(err.response?.data);
        authToaster(err.response?.data || "An error occurred", "error");
      }
      console.log("err from regis", err);
    }
  };

  const arr = [
    { key: "firstName", label: "First Name", type: "text", required: true },
    { key: "lastName", label: "Last Name", type: "text" },
    { key: "email", label: "Email", type: "email", required: true },
    { key: "password", label: "Password", type: "password", required: true },
  ];

  return (
    <div className="w-full max-w-md p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="mb-6 text-2xl font-bold text-white">Create your account</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {arr.map((item, index) => (
          <div key={item.key} className={index >= 2 ? "md:col-span-2" : ""}>
            <label
              className={`block mb-2 text-sm font-medium text-gray-300 ${item.required && "after:text-red-500 after:ml-0.5 after:content-['*']"}`}
            >
              {item.label}
            </label>
            <input
              type={item.type}
              value={userData[item.key as keyof typeof userData]}
              onChange={(e) => setUserData({ ...userData, [item.key]: e.target.value })}
              placeholder={`Enter your ${item.label.toLowerCase()}`}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              // required
            />
          </div>
        ))}

        {/* Submit Button */}
        <button
          type="submit"
          className="md:col-span-2 py-2 mt-2 font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Register
        </button>
      </form>

      {/* Sign In Link */}
      <p className="mt-4 text-center text-sm text-gray-400">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-500 hover:text-blue-400">
          Sign In
        </Link>
      </p>
    </div>
  );
}
