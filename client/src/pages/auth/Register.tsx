import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuthContext } from "../../contexts/AuthContext";
import { type InputFields, InputFieldComponent } from "../../components/InputFieldComponent";
import { FaEye, FaEyeSlash, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { validateEmail, validatePassword, validateFieldValue } from "../../utils/inputFieldValitor";
import { registerUser, sendOtpEmail, verifyEmailOtp } from "../../api/authApi";
import { CiEdit } from "react-icons/ci";
import { MdLoop } from "react-icons/md";
import { useAppDispatch, useAppSelector } from "../../stores/storeHook";
import { resetRemainingTimeCalculatorStore } from "../../stores/slices/remainingTimeSlice";
import { timeInSecondsFormatter } from "../../utils/remainingTimeCalculator";
import AuthRedirect from "./authComponents/AuthRedirect";
import LoadingAuthButton from "./authComponents/LoadingAuthButton";
import DividerComp from "../../components/ui/DividerComp";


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
      err: null,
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
      err: null,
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
      err: null,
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
      hidden: true,
      value: "",
      err: null,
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
      err: null,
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
      err: null,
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

  const { remainingSeconds, formattedRemainingTime, hasRemainingTimeFinished } = useAppSelector((state) => state.remainingTime);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  function updateRegisterStates(updatedRegisterStates: Partial<typeof registerStates>) {
    setRegisterStates((prev) => ({
      ...prev,
      ...updatedRegisterStates,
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
          hidden: !isOtpSent || isOtpVerified,
          value: !isOtpSent && !isOtpVerified ? "" : prev.otp.value,
          extraInfo: !isOtpSent && !isOtpVerified ? "" : prev.otp.extraInfo,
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

  const updateRegisterStatesAndInputFields = (updatedRegisterStates: Partial<typeof registerStates>, isRemainingTimeResetNeeded: boolean) => {
    if (isRemainingTimeResetNeeded) dispatch(resetRemainingTimeCalculatorStore());
    updateRegisterStates(updatedRegisterStates);
    updateRegisterInputFields(updatedRegisterStates);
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
      updateRegisterStatesAndInputFields({ isOtpSent: false, isResendingOtp: false }, true);
    }

    if (fieldKey === "otp") {
      updateRegisterStatesAndInputFields({ isOtpSent: false, isResendingOtp: true }, true);
    }
  };

  const { authToaster } = useAuthContext();

  const validateRegisterInputFeilds = (stopValidationFrom?: keyof typeof registerInputFields) => {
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

        let err = null;

        switch (field.key) {
          case "firstName":
            err = validateFieldValue({ inputField: { key: "First Name", value: field.value }, isRequired: true, maxLength: 30 });
            break;
          case "lastName":
            err = validateFieldValue({ inputField: { key: "Last Name", value: field.value }, maxLength: 30 });
            break;
          case "email":
            err = validateEmail(field.value);
            break;
          case "otp":
            err = validateFieldValue({ inputField: { key: "OTP", value: field.value }, isRequired: true, exactLength: 6 });
            break;
          case "password":
            err = validatePassword(field.value);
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
      const hasErrors = validateRegisterInputFeilds("otp");
      if (hasErrors) return;
      updateRegisterStates({ isSendingOtp: true });
      const res = await sendOtpEmail(registerInputFields.email.value, "Register");
      if (res.success) {
        updateRegisterStatesAndInputFields({ isSendingOtp: false, isOtpSent: true }, false);
        authToaster(res.message);
      } else {
        authToaster(res.message, "error");
      }
      updateRegisterStates({ isSendingOtp: false });
      return;
    }

    if (!registerStates.isOtpVerified) {
      const hasErrors = validateRegisterInputFeilds("password");
      if (hasErrors) return;
      updateRegisterStates({ isVerifyingOtp: true });
      const res = await verifyEmailOtp(registerInputFields.email.value, registerInputFields.otp.value);
      if (res.success) {
        authToaster(res.message, "success");
        updateRegisterStatesAndInputFields({ isOtpVerified: true }, false);
      } else {
        authToaster(res.message, "error");
      }
      updateRegisterStates({ isVerifyingOtp: false });
      return;
    }

    // validate Register inputs
    const hasErrors = validateRegisterInputFeilds();
    if (hasErrors) return;

    const userData = {
      firstName: registerInputFields.firstName.value.trim(),
      lastName: registerInputFields.lastName.value.trim(),
      email: registerInputFields.email.value.trim(),
      otp: registerInputFields.otp.value.trim(),
      password: registerInputFields.password.value.trim(),
    };

    updateRegisterStates({ isRegistering: true });
    const res = await registerUser(userData);
    if (res.success) {
      authToaster(res.message);
      updateRegisterStatesAndInputFields({ isOtpSent: false, isResendingOtp: false, isOtpVerified: false }, true);
      navigate("/");
    } else {
      if (res.message === "OTP expired, please resend") {
        updateRegisterStatesAndInputFields({ isOtpSent: false, isResendingOtp: true, isOtpVerified: false }, true);
      }
      authToaster(res.message, "error");
    }
    updateRegisterStates({ isRegistering: false });
  };

  useEffect(() => {
    if (hasRemainingTimeFinished) {
      updateRegisterStatesAndInputFields({ isOtpSent: false, isResendingOtp: true, isOtpVerified: false }, true);
      authToaster("OTP expired, please resend", "error");
    }

    setRegisterInputFields((prev) => {
      if (!registerStates.isOtpSent || registerStates.isOtpVerified || hasRemainingTimeFinished) {
        return prev;
      }

      const resendCooldown = Math.max(0, remainingSeconds - 180);
      const isOtpResendDisabled = resendCooldown > 0;
      const formattedOtpResendTime = timeInSecondsFormatter(resendCooldown);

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
    });
  }, [remainingSeconds, registerStates.isOtpSent, registerStates.isOtpVerified, hasRemainingTimeFinished]);

  return (
    <>
      {/* Heading */}
      <h2 className="text-center text-2xl font-extrabold ">Create your account</h2>

      {/* Divider */}
      <DividerComp text="Please fill in the details to get started." />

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
          className="init-button auth-button md:col-span-2"
        >
          {(() => {
            if (!registerStates.isOtpSent) {
              return registerStates.isSendingOtp
                ? registerStates.isResendingOtp
                  ? LoadingAuthButton("Resending OTP...")
                  : LoadingAuthButton("Sending OTP...")
                : registerStates.isResendingOtp
                  ? "Resend OTP"
                  : "Send OTP";
            }

            if (!registerStates.isOtpVerified) {
              return registerStates.isVerifyingOtp ? LoadingAuthButton("Verifying OTP...") : "Verify OTP";
            }

            return registerStates.isRegistering ? LoadingAuthButton("Registering...") : "Register";
          })()}
        </button>
      </form>

      {/* Sign In Link */}
      <AuthRedirect text="Already have an account?" linkText="Sign In" to="/login" />

      {registerStates.isOtpSent && (
        <div className={`w-fit mx-auto p-2 rounded-lg text-center mt-4 font-extrabold bg-primary `}>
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
