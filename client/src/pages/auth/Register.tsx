import React, { use, useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import { globalAxios } from "../../api/axios";
import { useAuthContext } from "../../contexts/AuthContext";
import { type InputFields, InputFieldComponent } from "../../components/InputFieldComponent";
import { FaEye, FaEyeSlash, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { validateEmail, validateOtp, validatePassword } from "../../utils/inputFieldValitor";
import { registerUser, sendOtpEmail, verifyEmailOtp } from "../../api/authApi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
import { MdLoop } from "react-icons/md";
import { useAppDispatch, useAppSelector } from "../../stores/storeHook";
import { clearRemainingTimeInterval, resetRemainingTimeCalculatorStore } from "../../stores/slices/remainingTimeSlice";

const loadingContent = (text: string) => (
  <span className="flex items-center gap-2">
    <AiOutlineLoading3Quarters className="animate-spin" />
    {text}
  </span>
);

export default function Register() {
  const [registerInputFields, setRegisterInputFields] = useState<InputFields>({
    firstName: {
      key: "firstName",
      label: "First Name",
      type: "text",
      required: true,
      disabled: false,
      hidden: false,
      value: "",
      err: "",
      action: { hasAction: false },
    },
    lastName: {
      key: "lastName",
      label: "Last Name",
      type: "text",
      required: false,
      disabled: false,
      hidden: false,
      value: "",
      err: "",
      action: { hasAction: false },
    },
    email: {
      key: "email",
      label: "Email",
      type: "text",
      required: true,
      disabled: false,
      hidden: false,
      value: "",
      err: "",
      action: {
        hasAction: true,
        actionIcon: CiEdit,
        actionTitle: "Edit Email",
        disabled: true,
      },
    },
    otp: {
      key: "otp",
      label: "OTP",
      type: "number",
      required: true,
      disabled: true,
      hidden: false,
      value: "",
      err: "",
      extraInfo: "",
      action: {
        hasAction: true,
        actionIcon: MdLoop,
        actionTitle: "Resend OTP",
        disabled: true,
      },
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
    confirmPassword: {
      key: "confirmPassword",
      label: "Confirm Password",
      type: "password",
      required: true,
      disabled: false,
      hidden: true,
      value: "",
      err: "",
      action: {
        hasAction: true,
        actionIcon: FaEye,
        actionTitle: "Show Confirm Password",
        disabled: false,
      },
    },
  });

  const [registerStates, setRegisterStates] = useState({
    isSendingOtp: false,
    isOtpSent: false,
    isResendingOtp: false,
    isVerifyingOtp: false,
    isOtpVerified: false,
    isRegistering: false,
  });

  const { remainingSeconds, formattedRemainingTime } = useAppSelector((state) => state.remainingTime);
  const dispatch = useAppDispatch();

  function updateRegisterStates(newStates: Partial<typeof registerStates>) {
    setRegisterStates((prev) => ({
      ...prev,
      ...newStates,
    }));
  }

  function updateRegisterInputFields(updatedRegisterStates: Partial<typeof registerStates>) {
    setRegisterInputFields((prev) => {
      const isOtpSent = updatedRegisterStates.isOtpSent ?? false;
      const isOtpVerified = updatedRegisterStates.isOtpVerified ?? false;

      return {
        ...prev,

        email: {
          ...prev.email,
          disabled: isOtpSent || isOtpVerified,

          action: isOtpVerified
            ? {
              hasAction: false,
            }
            : {
              ...prev.email.action,
              disabled: !isOtpSent,
            },
        },

        otp: {
          ...prev.otp,
          disabled: !isOtpSent || isOtpVerified,
          value: !isOtpSent && !isOtpVerified ? "" : prev.otp.value,
          extraInfo: !isOtpSent && !isOtpVerified ? "" : prev.otp.extraInfo,
          hidden: isOtpVerified,
          action: {
            ...prev.otp.action,
            disabled: !isOtpSent,
          },
        },

        password: {
          ...prev.password,
          hidden: !isOtpVerified,
        },

        confirmPassword: {
          ...prev.confirmPassword,
          hidden: !isOtpVerified,
        },
      };
    });
  }

  const handleRegisterInputFieldsAction = async (fieldKey: string): Promise<void> => {
    if (fieldKey === "password" || fieldKey === "confirmPassword") {
      setRegisterInputFields((prev) => {
        const currentFieldValue = prev[fieldKey];

        if (!currentFieldValue.action?.hasAction) {
          return prev;
        }

        const isHidden = currentFieldValue.type === "password";

        return {
          ...prev,
          [fieldKey]: {
            ...currentFieldValue,
            type: isHidden ? "text" : "password",
            action: {
              // hasAction: true,
              ...currentFieldValue.action,
              actionIcon: isHidden
                ? fieldKey === "password"
                  ? FaRegEyeSlash
                  : FaEyeSlash
                : fieldKey === "password"
                  ? FaRegEye
                  : FaEye,
              actionTitle: isHidden
                ? fieldKey === "password"
                  ? "Hide Password"
                  : "Hide Confirm Password"
                : fieldKey === "password"
                  ? "Show Password"
                  : "Show Confirm Password",
            },
          },
        };
      });
    }

    if (fieldKey === "email") {
      setRegisterStates((prev) => ({
        ...prev,
        isOtpSent: false,
        isResendingOtp: false,
      }));

      dispatch(resetRemainingTimeCalculatorStore());
      updateRegisterInputFields({ isOtpSent: false });
    }

    if (fieldKey === "otp") {
      updateRegisterStates({ isResendingOtp: true, isOtpSent: false });
      updateRegisterInputFields({ isOtpSent: false });
    }
  };

  const { authToaster } = useAuthContext();

  const validateRegisterInputs = (stopValidationFrom?: keyof typeof registerInputFields) => {
    let hasError = false;
    let shouldSkipValidation = false;

    const updatedFields = Object.entries(registerInputFields).reduce(
      (acc, [key, field]) => {
        if (shouldSkipValidation) {
          acc[key] = field;
          return acc;
        }

        if (key === stopValidationFrom) {
          shouldSkipValidation = true;
          acc[key] = field;
          return acc;
        }

        let err = "";

        switch (field.key) {
          case "email":
            err = validateEmail(field.value) || "";
            break;
          case "otp":
            err = validateOtp(field.value) || "";
            break;
          case "password":
            err = validatePassword(field.value) || "";
            break;
          case "confirmPassword":
            if (field.value !== registerInputFields.password.value) {
              err = "Passwords do not match";
            }
            break;
          default:
            if (field.required && !field.value.trim()) {
              err = `${field.label} is required`;
            }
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

    setRegisterInputFields(updatedFields);
    return hasError;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!registerStates.isOtpSent) {
      const hasErrors = validateRegisterInputs("otp");
      if (hasErrors) return;
      updateRegisterStates({ isSendingOtp: true });
      const res = await sendOtpEmail(registerInputFields.email.value, "Register");
      if (res.success) {
        updateRegisterStates({ isSendingOtp: false, isOtpSent: true });
        updateRegisterInputFields({ isOtpSent: true, isOtpVerified: false });
        authToaster(res.message);
      } else {
        authToaster(res.message, "error");
      }
      updateRegisterStates({ isSendingOtp: false });
      return;
    }

    if (!registerStates.isOtpVerified) {
      const hasErrors = validateRegisterInputs("password");
      if (hasErrors) return;
      updateRegisterStates({ isVerifyingOtp: true });
      const res = await verifyEmailOtp(registerInputFields.email.value, registerInputFields.otp.value);
      if (res.success) {
        updateRegisterStates({ isOtpVerified: true });
        updateRegisterInputFields({ isOtpVerified: true });
        authToaster(res.message);
        dispatch(resetRemainingTimeCalculatorStore());
      } else {
        authToaster(res.message, "error");
      }
      updateRegisterStates({ isVerifyingOtp: false });
      return;
    }

    // validate Register inputs
    const hasErrors = validateRegisterInputs();
    if (hasErrors) return;

    const userData = {
      firstName: registerInputFields.firstName.value.trim(),
      lastName: registerInputFields.lastName.value.trim(),
      email: registerInputFields.email.value.trim(),
      otp: registerInputFields.otp.value.trim(),
      password: registerInputFields.password.value.trim(),
    };

    // if (registerStates.isOtpVerified) {
    updateRegisterStates({ isRegistering: true });
    const res = await registerUser(userData);
    if (res.success) {
      authToaster(res.message);
    } else {
      if (res.message === "OTP expired, please resend") {
        dispatch(resetRemainingTimeCalculatorStore());
        updateRegisterStates({ isOtpSent: false, isResendingOtp: true, isOtpVerified: false });
        updateRegisterInputFields({ isOtpSent: false, isOtpVerified: false });
      }
      authToaster(res.message);
    }
    updateRegisterStates({ isRegistering: false });
    // }
  };

  useEffect(() => {
    setRegisterInputFields((prev) => {
      if (!registerStates.isOtpSent || registerStates.isOtpVerified) {
        return prev;
      }

      const resendCooldown = Math.max(0, remainingSeconds - 180);
      const isOtpResendDisabled = resendCooldown > 0;
      const otpResendMinutes = Math.floor(resendCooldown / 60);
      const otpResendSeconds = resendCooldown % 60;
      const formattedOtpResendTime = `${String(otpResendMinutes).padStart(2, "0")}:${String(otpResendSeconds).padStart(
        2,
        "0",
      )}`;

      // if (prev.otp.action.hasAction && prev.otp.action.disabled !== isOtpResendDisabled) {
      return {
        ...prev,
        otp: {
          ...prev.otp,
          extraInfo: isOtpResendDisabled ? `Resend OTP in ${formattedOtpResendTime}` : "",
          action: {
            ...prev.otp.action,
            disabled: isOtpResendDisabled,
          },
        },
      };
      // }
      // return prev;
    });
  }, [remainingSeconds, registerStates.isOtpSent, registerStates.isOtpVerified]);

  return (
    <>
      {/* Heading */}
      <h2 className="text-center text-2xl font-extrabold text-gray-800 dark:text-white mb-2">Create your account</h2>

      {/* Divider */}
      <div className="flex items-center my-4">
        <hr className="grow border-gray-300 dark:border-gray-600" />
        <p className="px-2 text-sm text-gray-500 dark:text-gray-400">Please fill in the details to get started.</p>

        <hr className="grow border-gray-300 dark:border-gray-600" />
      </div>

      <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(registerInputFields).map(([key, value], index) => (
          <div key={key} className={`${index >= 2 ? "md:col-span-2" : ""} ${value.hidden ? "hidden" : ""}`.trim()}>
            <InputFieldComponent
              inputField={value}
              setInputFields={setRegisterInputFields}
              actionFunction={handleRegisterInputFieldsAction}
            />
          </div>
        ))}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={registerStates.isSendingOtp || registerStates.isVerifyingOtp || registerStates.isRegistering}
          className="init-button md:col-span-2 py-2 mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center"
        >
          {(() => {
            if (!registerStates.isOtpSent) {
              return registerStates.isSendingOtp
                ? registerStates.isResendingOtp
                  ? loadingContent("Resending OTP...")
                  : loadingContent("Sending OTP...")
                : registerStates.isResendingOtp
                  ? "Resend OTP"
                  : "Send OTP";
            }

            if (!registerStates.isOtpVerified) {
              return registerStates.isVerifyingOtp ? loadingContent("Verifying OTP...") : "Verify OTP";
            }

            return registerStates.isRegistering ? loadingContent("Registering...") : "Register";
          })()}
        </button>
      </form>

      {/* Sign In Link */}
      <p className="mt-4 text-center text-sm text-gray-400">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-500 hover:text-blue-400">
          Sign In
        </Link>
      </p>

      {!registerStates.isOtpVerified && (
        <div className={`w-fit mx-auto p-2 rounded-lg text-center mt-4 font-extrabold bg-primary ${!registerStates.isOtpSent && "hidden"}`}>
          <p>
            {remainingSeconds <= 0
              ? "OTP expired, please resend"
              : `OTP expires in ${formattedRemainingTime}`
            }
          </p>
        </div>
      )}
    </>
  );
}
