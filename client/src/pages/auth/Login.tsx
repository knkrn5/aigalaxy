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
      action: { hasAction: true, actionIcon: IoIosMail, actionTitle: "", actionFunciton: () => {} },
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
        actionTitle: "Show Password",
        actionFunciton: () => {
          setLoginInputFields((prev) =>
            prev.map((field) =>
              field.key === "password"
                ? {
                    ...field,
                    type: field.type === "password" ? "text" : "password",
                    action: {
                      ...field.action,
                      actionIcon: field.type === "password" ? FaRegEyeSlash : FaRegEye,
                      actionTitle: field.type === "password" ? "Hide Password" : "Show Password",
                    },
                  }
                : field,
            ),
          );
        },
      },
    },
  ]);

  const { authToaster, refetchProfile } = useAuthContext();

  const validateLoginInputs = () => {
    let hasError = false;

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

    if (validateLoginInputs()) {
      return;
    }

    const userData = loginInputFields.reduce((acc, field) => ({ ...acc, [field.key]: field.value }), {});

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
    <>
      <h2 className="text-2xl font-extrabold text-center mb-4">Login</h2>

      {/* Divider */}
      <div className="flex items-center my-4">
        <hr className="grow border-gray-300 dark:border-gray-600" />
        <span className="px-2 text-sm text-gray-500 dark:text-gray-400">login</span>
        <hr className="grow border-gray-300 dark:border-gray-600" />
      </div>

      <form onSubmit={handleSubmit} className="gap-4 space-y-4 ">
        {loginInputFields.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between">
              <label
                className={`block mt-2 text-sm font-medium ${item.required && "after:ml-0.5 after:text-red-500 after:content-['*']"}`}
              >
                {item.label}
              </label>
              {item.action.hasAction && (
                <button
                  type="button"
                  title={item.action.actionTitle}
                  onClick={item.action.actionFunciton}
                  className="ml-2 text-sm cursor-pointer"
                >
                  <item.action.actionIcon color="white" className="" />
                </button>
              )}
            </div>
            <input
              type={item.type}
              value={loginInputFields.find((field) => field.key === item.key)?.value || ""}
              onChange={(e) => {
                setLoginInputFields((prev) =>
                  prev.map((field) => (field.key === item.key ? { ...field, value: e.target.value, err: "" } : field)),
                );
              }}
              placeholder={`Enter your ${item.label.toLowerCase()}`}
              className={`w-full px-4 py-2 bg-primary border border-secondary rounded-lg text-white placeholder-gray-500 outline-none focus:ring-0 focus:border-blue-500 ${item.err ? "border-red-500" : ""}`}
            />
            {item.err && <p className="mt-1 text-sm text-red-500">{item.err}</p>}
          </div>
        ))}

        {/* Submit Button */}
        <button
          type="submit"
          className="init-button w-full py-2 mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Sign In
        </button>
      </form>

      {/* Sign In Link */}
      <div className="flex flex-col items-center mt-4">
        <p className=" text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500 dark:text-blue-400 hover:underline">
            Sign up
          </Link>
        </p>
        <button
          type="button"
          className="mt-2 text font-bold  text-gray-600 dark:text-gray-400 hover:underline duration-300 transition-transform cursor-pointer"
          onClick={() => {
            // navigate("/reset-password");
          }}
        >
          Forgot Password
        </button>
      </div>
    </>
  );
}
