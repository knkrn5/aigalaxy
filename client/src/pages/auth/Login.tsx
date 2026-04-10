import React, { useState } from "react";
import { Link } from "react-router";
import { globalAxios } from "../../api/axios";
import axios from "axios";
import { useAuthContext } from "../../contexts/AuthContext";
import { validateEmail, validatePassword } from "../../utils/inputFeildValitor";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

export default function Login() {
  const [loginInputFields, setLoginInputFields] = useState([
    {
      key: "email",
      label: "Email",
      type: "text",
      required: true,
      value: "",
      err: "",
      action: { hasAction: true, actionIcon: IoIosMail, triggerActoin: () => {} },
    },
    {
      key: "password",
      label: "Password",
      type: "password",
      required: true,
      value: "",
      err: "",
      action: {
        hasAction: true,
        actionIcon: FaRegEye,
        triggerActoin: () => {
          setLoginInputFields((prev) =>
            prev.map((field) =>
              field.key === "password"
                ? {
                    ...field,
                    type: field.type === "password" ? "text" : "password",
                    action: {
                      ...field.action,
                      actionIcon: field.type === "password" ? FaRegEyeSlash : FaRegEye,
                    },
                  }
                : field,
            ),
          );
        },
      },
    },
  ]);

  /*  function togglePasswordVisibility() {
    setLoginInputFields((prev) =>
      prev.map((field) =>
        field.key === "password"
          ? {
              ...field,
              type: field.type === "password" ? "text" : "password",
            }
          : field,
      ),
    );
  } */

  // const [userData, setUserData] = useState({
  //   email: "",
  //   password: "",
  // });

  const { authToaster, refetchProfile } = useAuthContext();

  const validateInputs = () => {
    let hasError = false;

    // const emailError = validateEmail(userData.email);
    const emailError = validateEmail(loginInputFields.find((field) => field.key === "email")?.value || "");
    if (emailError) {
      setLoginInputFields((prev) =>
        prev.map((field) => (field.key === "email" ? { ...field, err: emailError } : field)),
      );
      hasError = true;
    } else {
      setLoginInputFields((prev) => prev.map((field) => (field.key === "email" ? { ...field, err: "" } : field)));
    }

    const passwordError = validatePassword(loginInputFields.find((field) => field.key === "password")?.value || "");
    if (passwordError) {
      setLoginInputFields((prev) =>
        prev.map((field) => (field.key === "password" ? { ...field, err: passwordError } : field)),
      );
      hasError = true;
    } else {
      setLoginInputFields((prev) => prev.map((field) => (field.key === "password" ? { ...field, err: "" } : field)));
    }

    return hasError;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateInputs()) {
      return;
    }

    const userData = loginInputFields.reduce((acc, field) => ({ ...acc, [field.key]: field.value }), {});
    console.log("reducer user data", userData);

    try {
      const res = await globalAxios.post("/auth/login", userData, {
        withCredentials: true,
      });

      console.log(await res.data);
      authToaster(res.data.message || "Login successful", "success");
      // Refetch profile to update AuthLayout with logged-in user info
      if (refetchProfile) {
        setTimeout(() => {
          refetchProfile();
        }, 100);
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.log(err.response?.data);
        authToaster(err.response?.data?.message || "An error occurred", "error");
      }
      console.log("err from login", err);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="mb-6 text-2xl font-bold text-white">Sign In</h2>

      <form onSubmit={handleSubmit} className="gap-4 ">
        {loginInputFields.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between">
              <label
                className={`block mt-2 text-sm font-medium text-gray-300 ${item.required && "after:ml-0.5 after:text-red-500 after:content-['*']"}`}
              >
                {item.label}
              </label>
              {item.action.hasAction && (
                <button
                  type="button"
                  onClick={item.action.triggerActoin}
                  className="ml-2 text-sm text-blue-500 hover:text-blue-400"
                >
                  {/* {item.action.state ? "Hide" : "Show"} */}
                  <item.action.actionIcon />
                </button>
              )}
            </div>
            <input
              type={item.type}
              // value={userData[item.key as keyof typeof userData]}
              value={loginInputFields.find((field) => field.key === item.key)?.value || ""}
              onChange={(e) => {
                // setUserData({ ...userData, [item.key]: e.target.value });
                setLoginInputFields((prev) =>
                  prev.map((field) => (field.key === item.key ? { ...field, value: e.target.value, err: "" } : field)),
                );
              }}
              placeholder={`Enter your ${item.label.toLowerCase()}`}
              className={`w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 ${item.err && "border-red-500"}`}
            />
            {item.err && <p className="mt-1 text-sm text-red-500">{item.err}</p>}
          </div>
        ))}

        {/* Submit Button */}
        <button
          type="submit"
          className="md:col-span-2 py-2 mt-2 font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Sign In
        </button>
      </form>

      {/* Sign In Link */}
      <p className="mt-4 text-center text-sm text-gray-400">
        Don't have an account?{" "}
        <Link to="/register" className="text-blue-500 hover:text-blue-400">
          Register
        </Link>
      </p>
    </div>
  );
}
