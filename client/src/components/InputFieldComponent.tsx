import React from "react";

type BaseField = {
  key: string;
  label: string;
  type: string;
  required: boolean;
  value: string;
  err: string;
};

export type InputFieldProps =
  | (BaseField & {
      action: {
        hasAction: true;
        actionIcon: React.ElementType;
        actionTitle: string;
        actionFunciton: () => void;
      };
    })
  | (BaseField & {
      action?: {
        hasAction: false;
      };
    });

// const arr = [
//   {
//     key: "email",
//     label: "Email",
//     type: "text",
//     required: true,
//     value: "",
//     err: "",
//     action: { hasAction: true, actionIcon: IoIosMail, actionTitle: "", actionFunciton: () => {} },
//   },
//   {
//     key: "password",
//     label: "Password",
//     type: "password",
//     required: true,
//     value: "",
//     err: "",
//     action: {
//       hasAction: true,
//       actionIcon: FaRegEye,
//       actionTitle: "Show Password",
//       actionFunciton: () => {
//         setLoginInputFields((prev) =>
//           prev.map((field) =>
//             field.key === "password"
//               ? {
//                   ...field,
//                   type: field.type === "password" ? "text" : "password",
//                   action: {
//                     ...field.action,
//                     actionIcon: field.type === "password" ? FaRegEyeSlash : FaRegEye,
//                     actionTitle: field.type === "password" ? "Hide Password" : "Show Password",
//                   },
//                 }
//               : field,
//           ),
//         );
//       },
//     },
//   },
// ];

export function InputFieldComponent(
  inputField: InputFieldProps,
  setInputFields: React.Dispatch<React.SetStateAction<InputFieldProps[]>>,
) {
  return (
    <>
      <div className="flex justify-between">
        <label
          className={`block mt-2 text-sm font-medium ${inputField.required && "after:ml-0.5 after:text-red-500 after:content-['*']"}`}
        >
          {inputField.label}
        </label>
        {inputField.action?.hasAction && (
          <button
            type="button"
            title={inputField.action.actionTitle}
            onClick={inputField.action.actionFunciton}
            className="ml-2 text-sm text-primary cursor-pointer"
          >
            <inputField.action.actionIcon size={15} />
          </button>
        )}
      </div>
      <input
        type={inputField.type}
        value={inputField.value}
        onChange={(e) => {
          setInputFields((prev) =>
            prev.map((field) => (field.key === inputField.key ? { ...field, value: e.target.value, err: "" } : field)),
          );
        }}
        placeholder={`Enter your ${inputField.label.toLowerCase()}`}
        className={`w-full px-4 py-2 bg-primary border rounded-lg placeholder-gray-500 focus:outline-none ring-0 focus:border-blue-500 ${inputField.err ? "border-red-500" : "border-secondary"}`}
      />
      {inputField.err && <p className="mt-1 text-sm text-red-500">{inputField.err}</p>}
    </>
  );
}
