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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateLoginInputs()) {
      return;
    }

    const userData = {
      email: loginInputFields.email.value.trim(),
      password: loginInputFields.password.value.trim(),
    };

    setLoginStates({ isLoginningIn: true });

    try {
      const res = await globalAxios.post("/auth/login", userData);

      /*     const profileRes = await globalAxios.get("/account/profile", {
        withCredentials: true,
      });

      dispatch(
        setUserInfo({
          firstName: profileRes.data.firstName || "",
          lastName: profileRes.data.lastName || "",
          email: profileRes.data.email || "",
        }),
      ); */

      // console.log(res.data);

      authToaster(res.data.message || "Login successful", "success");
      navigate("/");
      // globalThis.location.href = "/";
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.log(err.response?.data);
        authToaster(err.response?.data?.message || "An error occurred", "error");
      }
      console.log("err from login", err);
    } finally {
      setLoginStates({ isLoginningIn: false });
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
          className="init-button flex justify-center items-center gap-2 w-full py-2 mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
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

      {/* Sign In Link */}
      <div className="flex flex-col items-center mt-4">
        <p className=" text-sm text-secondary">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500 dark:text-blue-400 hover:underline">
            Sign Up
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
