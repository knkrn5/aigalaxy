import React, { useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import { globalAxios } from "../../api/axios";
import { useAuthContext } from "../../contexts/AuthContext";
import { type InputFieldProps, InputFieldComponent } from "../../components/InputFieldComponent";
import { FaEye, FaEyeSlash, FaRegEye, FaRegEyeSlash } from "react-icons/fa";

export default function Register() {
  const actionFunctionTask = (field: InputFieldProps, fieldKey: string): InputFieldProps => {
    if (field.key !== fieldKey || !field.action?.hasAction) {
      return field;
    }

    if (fieldKey === "password") {
      return {
        ...field,
        type: field.type === "password" ? "text" : "password",
        action: {
          ...field.action,
          actionIcon: field.type === "password" ? FaRegEyeSlash : FaRegEye,
          actionTitle: field.type === "password" ? "Hide Password" : "Show Password",
        },
      };
    } else if (fieldKey === "confirmPassword") {
      return {
        ...field,
        type: field.type === "password" ? "text" : "password",
        action: {
          ...field.action,
          actionIcon: field.type === "password" ? FaEyeSlash : FaEye,
          actionTitle: field.type === "password" ? "Hide Confirm Password" : "Show Confirm Password",
        },
      };
    } else if (fieldKey === "email") {
      console.log("email logic here");
    }

    return field;
  };

  const handleFieldAction = (fieldKey: string) => {
    setRegisterInputFields((prev) => prev.map((field) => actionFunctionTask(field, fieldKey)));
  };

  const [registerInputFields, setRegisterInputFields] = useState<InputFieldProps[]>([
    {
      key: "firstName",
      label: "First Name",
      type: "text",
      required: true,
      value: "",
      err: "",
      action: { hasAction: false },
    },
    {
      key: "lastName",
      label: "Last Name",
      type: "text",
      required: false,
      value: "",
      err: "",
      action: { hasAction: false },
    },
    {
      key: "email",
      label: "Email",
      type: "email",
      required: true,
      value: "",
      err: "",
      action: {
        hasAction: false,
      },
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
        actionFunction: () => handleFieldAction("password"),
      },
    },
    {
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
        // actionFunction: (): void =>
        //   setRegisterInputFields((prev) => prev.map((field) => togglePasswordField(field, "confirmPassword"))),
        actionFunction: () => handleFieldAction("confirmPassword"),
      },
    },
  ]);

  const { authToaster } = useAuthContext();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const userData = registerInputFields.reduce((acc, field) => {
      return { ...acc, [field.key]: field.value };
    }, {});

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
        {registerInputFields.map((item, index) => (
          <div key={item.key} className={index >= 2 ? "md:col-span-2" : ""}>
            {InputFieldComponent(item, setRegisterInputFields)}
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
    </>
  );
}
