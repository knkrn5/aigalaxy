import React, { useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import { globalAxios } from "../../api/axios";
import { useAuthContext } from "../../contexts/AuthContext";
import { type InputFields, InputFieldComponent } from "../../components/InputFieldComponent";
import { FaEye, FaEyeSlash, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { validateEmail, validatePassword } from "../../utils/inputFieldValitor";

export default function Register() {
  const togglePasswordField = (fieldKey: string): void => {
    if (fieldKey === "password") {
      setRegisterInputFields((prev) => {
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

    if (fieldKey === "confirmPassword") {
      setRegisterInputFields((prev) => {
        const confirmPasswordField = prev.confirmPassword;

        if (!confirmPasswordField.action?.hasAction) {
          return prev;
        }

        const isHidden = confirmPasswordField.type === "password";

        return {
          ...prev,
          confirmPassword: {
            ...confirmPasswordField,
            type: isHidden ? "text" : "password",
            action: {
              hasAction: true,
              actionFunction: confirmPasswordField.action.actionFunction,
              actionIcon: isHidden ? FaEyeSlash : FaEye,
              actionTitle: isHidden ? "Hide Confirm Password" : "Show Confirm Password",
            },
          },
        };
      });
    }
  };

  const [registerInputFields, setRegisterInputFields] = useState<InputFields>({
    firstName: {
      key: "firstName",
      label: "First Name",
      type: "text",
      required: true,
      value: "",
      err: "",
      action: { hasAction: false },
    },
    lastName: {
      key: "lastName",
      label: "Last Name",
      type: "text",
      required: false,
      value: "",
      err: "",
      action: { hasAction: false },
    },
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
    confirmPassword: {
      key: "confirmPassword",
      label: "Confirm Password",
      type: "password",
      required: true,
      value: "",
      err: "",
      action: {
        hasAction: true,
        actionIcon: FaEye,
        actionTitle: "Show Confirm Password",
        actionFunction: () => togglePasswordField("confirmPassword"),
      },
    },
  });

  const { authToaster } = useAuthContext();

  const validateRegisterInputs = () => {
    let hasError = false;

    const updatedRegisterFields = Object.entries(registerInputFields).reduce(
      (acc, [key, field]) => {
        let err = "";

        if (field.key === "email") {
          err = validateEmail(field.value) || "";
        } else if (field.key === "password") {
          err = validatePassword(field.value) || "";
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
      {} as typeof registerInputFields,
    );

    setRegisterInputFields(updatedRegisterFields);
    return hasError;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateRegisterInputs()) {
      return;
    }

    const userData = {
      firstName: registerInputFields.firstName.value.trim(),
      lastName: registerInputFields.lastName.value.trim(),
      email: registerInputFields.email.value.trim(),
      password: registerInputFields.password.value.trim(),
      confirmPassword: registerInputFields.confirmPassword.value.trim(),
    };

    if (userData.password !== userData.confirmPassword) {
      setRegisterInputFields((prev) => ({
        ...prev,
        confirmPassword: {
          ...prev.confirmPassword,
          err: "Passwords did not match",
        },
      }));
      return;
    }

    try {
      console.log("Register:", userData);
      const res = await globalAxios.post("/auth/register", userData);

      console.log(await res.data);
      authToaster(res.data || "Registration successful", "success");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.log(err.response?.data);
        authToaster(err.response?.data || "An error occurred", "error");
      }
      console.log("err from regis", err);
    }
  };

  return (
    <>
      {/* Heading */}
      <h2 className="text-center text-2xl font-extrabold text-gray-800 dark:text-white mb-2">Create your account</h2>
      {/* <p className="text-center text-gray-500 dark:text-gray-400 mb-6">Please fill in the details to get started.</p> */}

      {/* Divider */}
      <div className="flex items-center my-4">
        <hr className="grow border-gray-300 dark:border-gray-600" />
        {/* <span className="px-2 text-sm text-gray-500 dark:text-gray-400">Details</span> */}
        <p className="px-2 text-sm text-gray-500 dark:text-gray-400">Please fill in the details to get started.</p>

        <hr className="grow border-gray-300 dark:border-gray-600" />
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(registerInputFields).map(([key, value], index) => (
          <div key={key} className={index >= 2 ? "md:col-span-2" : ""}>
            {InputFieldComponent(value, setRegisterInputFields)}
          </div>
        ))}

        {/* Submit Button */}
        <button
          type="submit"
          className="md:col-span-2 py-2 mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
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
    </>
  );
}
