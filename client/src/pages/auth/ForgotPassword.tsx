import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuthContext } from "../../contexts/AuthContext";
import { type InputFields, InputFieldComponent } from "../../components/InputFieldComponent";
import { FaEye, FaEyeSlash, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { validateEmail, validateOtp, validatePassword } from "../../utils/inputFieldValitor";
import { registerUser, sendOtpEmail, verifyEmailOtp } from "../../api/authApi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
import { MdLoop } from "react-icons/md";
import { useAppDispatch, useAppSelector } from "../../stores/storeHook";
import { resetRemainingTimeCalculatorStore } from "../../stores/slices/remainingTimeSlice";
import { timeInSecondsFormatter } from "../../utils/remainingTimeCalculator";


const loadingContent = (text: string) => (
    <span className="flex itemstimeInSecondsFormatter-center gap-2">
        <AiOutlineLoading3Quarters className="animate-spin" />
        {text}
    </span>
);

export default function ForgotPassword() {
    const [forgotPasswordInputFields, setForgotPasswordInputFields] = useState<InputFields>({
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
            hidden: true,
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

    const [forgotPasswordStates, setForgotPasswordStates] = useState({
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

    function updateForgotPasswordStates(updatedRegisterStates: Partial<typeof forgotPasswordStates>) {
        setForgotPasswordStates((prev) => ({
            ...prev,
            ...updatedRegisterStates,
        }));
    }

    function updateForgotPasswordInputFields(updatedForgotPasswordStates: Partial<typeof forgotPasswordStates>) {
        setForgotPasswordInputFields((prev) => {
            const isOtpSent = updatedForgotPasswordStates.isOtpSent ?? false;
            const isOtpVerified = updatedForgotPasswordStates.isOtpVerified ?? false;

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

    const updateForgotPasswordStatesAndInputFields = (updatedForgotPasswordStates: Partial<typeof forgotPasswordStates>, isRemainingTimeResetNeeded: boolean) => {
        if (isRemainingTimeResetNeeded) dispatch(resetRemainingTimeCalculatorStore());
        updateForgotPasswordStates(updatedForgotPasswordStates);
        updateForgotPasswordInputFields(updatedForgotPasswordStates);
    }

    const handleForgotPasswordInputFieldsAction = async (fieldKey: string): Promise<void> => {
        if (fieldKey === "password" || fieldKey === "confirmPassword") {
            setForgotPasswordInputFields((prev) => {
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
            updateForgotPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: false }, true);
        }

        if (fieldKey === "otp") {
            updateForgotPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: true }, true);
        }
    };

    const { authToaster } = useAuthContext();

    const validateForgotPasswordInputFields = (stopValidationFrom?: keyof typeof forgotPasswordInputFields) => {
        let hasError = false;
        let shouldSkipValidation = false;

        const updatedFields = Object.entries(forgotPasswordInputFields).reduce(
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
                        if (field.value !== forgotPasswordInputFields.password.value) {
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
            {} as typeof forgotPasswordInputFields,
        );

        setForgotPasswordInputFields(updatedFields);
        return hasError;
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!forgotPasswordStates.isOtpSent) {
            const hasErrors = validateForgotPasswordInputFields("otp");
            if (hasErrors) return;
            updateForgotPasswordStates({ isSendingOtp: true });
            const res = await sendOtpEmail(forgotPasswordInputFields.email.value, "Register");
            if (res.success) {
                updateForgotPasswordStatesAndInputFields({ isSendingOtp: false, isOtpSent: true }, false);
                authToaster(res.message);
            } else {
                authToaster(res.message, "error");
            }
            updateForgotPasswordStates({ isSendingOtp: false });
            return;
        }

        if (!forgotPasswordStates.isOtpVerified) {
            const hasErrors = validateForgotPasswordInputFields("password");
            if (hasErrors) return;
            updateForgotPasswordStates({ isVerifyingOtp: true });
            const res = await verifyEmailOtp(forgotPasswordInputFields.email.value, forgotPasswordInputFields.otp.value);
            if (res.success) {
                authToaster(res.message, "success");
                updateForgotPasswordStatesAndInputFields({ isOtpVerified: true }, false);
            } else {
                authToaster(res.message, "error");
            }
            updateForgotPasswordStates({ isVerifyingOtp: false });
            return;
        }

        // validate Register inputs
        const hasErrors = validateForgotPasswordInputFields();
        if (hasErrors) return;

        const userData = {
            email: forgotPasswordInputFields.email.value.trim(),
            otp: forgotPasswordInputFields.otp.value.trim(),
            password: forgotPasswordInputFields.password.value.trim(),
        };

        updateForgotPasswordStates({ isRegistering: true });
        const res = await registerUser(userData);
        if (res.success) {
            authToaster(res.message);
        } else {
            if (res.message === "OTP expired, please resend") {
                updateForgotPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: true, isOtpVerified: false }, true);
            }
            authToaster(res.message, "error");
        }
        updateForgotPasswordStates({ isRegistering: false });
    };

    useEffect(() => {
        if (hasRemainingTimeFinished) {
            updateForgotPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: true, isOtpVerified: false }, true);
            authToaster("OTP expired, please resend", "error");
        }

        setForgotPasswordInputFields((prev) => {
            if (!forgotPasswordStates.isOtpSent || forgotPasswordStates.isOtpVerified || hasRemainingTimeFinished) {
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
    }, [remainingSeconds, forgotPasswordStates.isOtpSent, forgotPasswordStates.isOtpVerified, hasRemainingTimeFinished]);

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

            <form onSubmit={handleRegister} className=" gap-4 space-y-4">
                {Object.entries(forgotPasswordInputFields).map(([key, value]) => (
                    <div key={key} className={`${value.hidden ? "hidden" : ""}`.trim()}>
                        <InputFieldComponent
                            inputField={value}
                            setInputFields={setForgotPasswordInputFields}
                            actionFunction={handleForgotPasswordInputFieldsAction}
                        />
                    </div>
                ))}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={forgotPasswordStates.isSendingOtp || forgotPasswordStates.isVerifyingOtp || forgotPasswordStates.isRegistering}
                    className="init-button flex justify-center items-center gap-2 w-full py-2 mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                    {(() => {
                        if (!forgotPasswordStates.isOtpSent) {
                            return forgotPasswordStates.isSendingOtp
                                ? forgotPasswordStates.isResendingOtp
                                    ? loadingContent("Resending OTP...")
                                    : loadingContent("Sending OTP...")
                                : forgotPasswordStates.isResendingOtp
                                    ? "Resend OTP"
                                    : "Send OTP";
                        }

                        if (!forgotPasswordStates.isOtpVerified) {
                            return forgotPasswordStates.isVerifyingOtp ? loadingContent("Verifying OTP...") : "Verify OTP";
                        }

                        return forgotPasswordStates.isRegistering ? loadingContent("Registering...") : "Register";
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

            {forgotPasswordStates.isOtpSent && (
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
