import React from "react";
import type { IconType } from "react-icons";

type InputFieldBase = {
  key: string;
  label: string;
  type: string;
  required: boolean;
  disabled: boolean;
  hidden: boolean;
  value: string;
  err: string | null;
  extraInfo?: string;
};

type InputFieldAction =
  | {
    hasAction: true;
    actionIcon: IconType;
    actionTitle: string;
    disabled: boolean;
  }
  | {
    hasAction: false;
  };

type InputField = InputFieldBase & {
  action: InputFieldAction;
};

export type InputFields = Record<string, InputField>;

export function InputFieldComponent({
  inputField,
  setInputFields,
  actionFunction,
}: {
  readonly inputField: InputField;
  readonly setInputFields: React.Dispatch<React.SetStateAction<InputFields>>;
  readonly actionFunction?: (fieldKey: string) => void;
}) {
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
            disabled={inputField.action.disabled}
            onClick={() => actionFunction?.(inputField.key)}
            className="init-button ml-2 text-sm text-primary"
          >
            <inputField.action.actionIcon size={20} />
          </button>
        )}
      </div>
      <input
        type={inputField.type}
        value={inputField.value}
        disabled={inputField.disabled}
        onChange={(e) => {
          setInputFields((prev) => ({
            ...prev,
            [inputField.key]: {
              ...prev[inputField.key],
              value: e.target.value,
              err: "",
            },
          }));
        }}
        placeholder={`Enter your ${inputField.label.toLowerCase()}`}
        className={`w-full px-4 py-2 bg-primary border rounded-lg placeholder-gray-500 focus:outline-none ring-0 focus:border-blue-500 ${inputField.err ? "border-red-500" : "border-primary"} disabled:opacity-50 disabled:cursor-not-allowed `}
      />
      {inputField.err && <p className="mt-1 text-sm text-red-500">{inputField.err}</p>}
      {inputField.extraInfo && <span className="text-sm text-secondary text-right mt-1">{inputField.extraInfo}</span>}
    </>
  );
}
