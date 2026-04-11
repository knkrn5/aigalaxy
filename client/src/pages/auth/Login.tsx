import React, { useState } from "react";
import { Link } from "react-router";
import { globalAxios } from "../../api/axios";
import axios from "axios";
import { useAuthContext } from "../../contexts/AuthContext";
import { validateEmail, validatePassword } from "../../utils/inputFieldValitor";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import {
  type InputFieldProps,
  type fullInputFieldProps,
  InputFieldComponent,
} from "../../components/InputFieldComponent";

export default function Login() {
  const togglePasswordField = (fieldKey: string): void => {
    if (fieldKey === "password") {
      setLoginInputFields((prev) => {
        const passwordField = prev.password;

        if (!passwordField.action?.hasAction) {
          return prev;
        }

        const isHidden = passwordField.type === "password";

        return {
          ...prev,
          password: {
            ...passwordField,
            type: isHidden ? "text" : "password",
            action: {
              hasAction: true,
              actionFunction: passwordField.action.actionFunction,
              actionIcon: isHidden ? FaRegEyeSlash : FaRegEye,
              actionTitle: isHidden ? "Hide Password" : "Show Password",
            },
          },
        };
      });
    }
  };

  const [loginInputFields, setLoginInputFields] = useState<fullInputFieldProps>({
    email: {
      key: "email",
      label: "Email",
      type: "text",
      required: true,
      value: "",
      err: "",
      action: { hasAction: false },
    },
    password: {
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
        actionFunction: () => togglePasswordField("password"),
      },
    },
  });

  const { authToaster, refetchProfile } = useAuthContext();

  const validateLoginInputs = () => {
    let hasError = false;

    const updatedloginFields = Object.entries(loginInputFields).reduce(
      (acc, [key, field]) => {
        let err = "";

        if (field.key === "email") {
          err = validateEmail(field.value) || "";
        }

        if (field.required && !field.value.trim()) {
          err = `${field.label} is required`;
        }

        if (err) hasError = true;

        acc[key] = {
          ...field,
          err,
        };

        return acc;
      },
      {} as typeof loginInputFields,
    );

    setLoginInputFields(updatedloginFields);

    return hasError;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateLoginInputs()) {
      return;
    }

    const userData = {
      email: loginInputFields.email.value.trim(),
      password: loginInputFields.password.value.trim(),
    };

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
        <hr className="grow border-secondary" />
        <span className="px-2 text-sm">login</span>
        <hr className="grow border-secondary" />
      </div>

      <form onSubmit={handleSubmit} className="gap-4 space-y-4 ">
        {Object.entries(loginInputFields).map(([key, value]) => (
          <div key={key}>{InputFieldComponent(value, setLoginInputFields)}</div>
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
        <p className=" text-sm text-secondary">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500 dark:text-blue-400 hover:underline">
            Sign up
          </Link>
        </p>
        <button
          type="button"
          className="mt-2 text font-bold  text-secondary hover:underline duration-300 transition-transform cursor-pointer"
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
