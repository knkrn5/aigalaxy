import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { globalAxios } from "../../api/axios";
import axios from "axios";
import { useAuthContext } from "../../contexts/AuthContext";
import { validateEmail } from "../../utils/inputFieldValitor";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { type InputFields, InputFieldComponent } from "../../components/InputFieldComponent";
import { useAppDispatch } from "../../stores/storeHook";
import { setUserInfo } from "../../stores/slices/userSlice";
import DividerComp from "../../components/ui/DividerComp";
import AuthRedirect from "./authComponents/AuthRedirect";
import { loginUser } from "../../api/authApi";


export default function Login() {
  const [loginInputFields, setLoginInputFields] = useState<InputFields>({
    email: {
      key: "email",
      label: "Email",
      type: "text",
      required: true,
      disabled: false,
      hidden: false,
      value: "",
      err: "",
      action: { hasAction: false },
    },
    password: {
      key: "password",
      label: "Password",
      type: "password",
      required: true,
      disabled: false,
      hidden: true,
      value: "",
      err: "",
      action: {
        hasAction: true,
        actionIcon: FaRegEye,
        actionTitle: "Show Password",
        disabled: false,
      },
    },
  });

  const [loginStates, setLoginStates] = useState({ isLoginningIn: false });
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleActionFunction = (fieldKey: string): void => {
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
              actionIcon: isHidden ? FaRegEyeSlash : FaRegEye,
              actionTitle: isHidden ? "Hide Password" : "Show Password",
              disabled: false,
            },
          },
        };
      });
    }
  };

  const { authToaster } = useAuthContext();

  const validateLoginInputs = () => {
    let hasError = false;

    const updatedloginFields = Object.entries(loginInputFields).reduce(
      (acc, [key, field]) => {
        let err = "";

        if (field.key === "email") {
          err = validateEmail(field.value) || "";
        } else if (field.required && !field.value.trim()) {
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateLoginInputs()) {
      return;
    }

    const userData = {
      email: loginInputFields.email.value.trim(),
      password: loginInputFields.password.value.trim(),
    };

    setLoginStates({ isLoginningIn: true });
    const res = await loginUser(userData);
    if (res.success) {
      authToaster(res.message, "success");
      navigate("/");
    } else {
      authToaster(res.message, "error");
    }
    setLoginStates({ isLoginningIn: false });

  };

  return (
    <>
      <h2 className="text-2xl font-extrabold text-center mb-4">Login</h2>

      {/* Divider */}
      <DividerComp text="Authenticate Yourself" />

      <form onSubmit={handleLogin} className="gap-4 space-y-4 ">
        {Object.entries(loginInputFields).map(([key, value]) => (
          <div key={key}>
            <InputFieldComponent
              inputField={value}
              setInputFields={setLoginInputFields}
              actionFunction={handleActionFunction}
            />
          </div>
        ))}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loginStates.isLoginningIn}
          className="init-button auth-button"
        >
          {loginStates.isLoginningIn ? (
            <>
              <AiOutlineLoading3Quarters className="animate-spin" stroke="currentColor" strokeWidth="40" />
              Signing In...
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      {/* Sign Up Link */}
      <div className="flex flex-col items-center">
        <AuthRedirect text="Don't have an account?" linkText="Sign Up" to="/register" />
        <Link
          to="/reset-password"
          className="mt-2 text font-bold  text-secondary hover:underline duration-300 transition-transform cursor-pointer"
        >
          Forgot Password
        </Link>
      </div>
    </>
  );
}

