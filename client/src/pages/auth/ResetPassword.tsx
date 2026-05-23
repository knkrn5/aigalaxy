import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuthContext } from "../../contexts/AuthContext";
import { type InputFields, InputFieldComponent } from "../../components/InputFieldComponent";
import { FaEye, FaEyeSlash, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { validateEmail, validateOtp, validatePassword } from "../../utils/inputFieldValitor";
import { resetPassword, sendOtpEmail, verifyEmailOtp } from "../../api/authApi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
import { MdLoop } from "react-icons/md";
import { useAppDispatch, useAppSelector } from "../../stores/storeHook";
import { resetRemainingTimeCalculatorStore } from "../../stores/slices/remainingTimeSlice";
import { timeInSecondsFormatter } from "../../utils/remainingTimeCalculator";
import DividerComp from "../../components/ui/DividerComp";

const loadingContent = (text: string) => (
    <span className="flex itemstimeInSecondsFormatter-center gap-2">
        <AiOutlineLoading3Quarters className="animate-spin" />
        {text}
    </span>
);

export default function ResetPassword() {
    const [resetPasswordInputFields, setResetPasswordInputFields] = useState<InputFields>({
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

    const [resetPasswordStates, setResetPasswordStates] = useState({
        isSendingOtp: false,
        isOtpSent: false,
        isResendingOtp: false,
        isVerifyingOtp: false,
        isOtpVerified: false,
        isResettingPassword: false,
    });

    const { remainingSeconds, formattedRemainingTime, hasRemainingTimeFinished } = useAppSelector((state) => state.remainingTime);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    function updateResetPasswordStates(updatedRegisterStates: Partial<typeof resetPasswordStates>) {
        setResetPasswordStates((prev) => ({
            ...prev,
            ...updatedRegisterStates,
        }));
    }

    function updateResetPasswordInputFields(updatedResetPasswordStates: Partial<typeof resetPasswordStates>) {
        setResetPasswordInputFields((prev) => {
            const isOtpSent = updatedResetPasswordStates.isOtpSent ?? false;
            const isOtpVerified = updatedResetPasswordStates.isOtpVerified ?? false;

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

    const updateResetPasswordStatesAndInputFields = (updatedResetPasswordStates: Partial<typeof resetPasswordStates>, isRemainingTimeResetNeeded: boolean) => {
        if (isRemainingTimeResetNeeded) dispatch(resetRemainingTimeCalculatorStore());
        updateResetPasswordStates(updatedResetPasswordStates);
        updateResetPasswordInputFields(updatedResetPasswordStates);
    }

    const handleResetPasswordInputFieldsAction = async (fieldKey: string): Promise<void> => {
        if (fieldKey === "password" || fieldKey === "confirmPassword") {
            setResetPasswordInputFields((prev) => {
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
            updateResetPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: false }, true);
        }

        if (fieldKey === "otp") {
            updateResetPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: true }, true);
        }
    };

    const { authToaster } = useAuthContext();

    const validateResetPasswordInputFields = (stopValidationFrom?: keyof typeof resetPasswordInputFields) => {
        let hasError = false;
        let shouldSkipValidation = false;

        const updatedFields = Object.entries(resetPasswordInputFields).reduce(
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
                        if (field.value !== resetPasswordInputFields.password.value) {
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
            {} as typeof resetPasswordInputFields,
        );

        setResetPasswordInputFields(updatedFields);
        return hasError;
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!resetPasswordStates.isOtpSent) {
            const hasErrors = validateResetPasswordInputFields("otp");
            if (hasErrors) return;
            updateResetPasswordStates({ isSendingOtp: true });
            const res = await sendOtpEmail(resetPasswordInputFields.email.value, "Password Reset");
            if (res.success) {
                updateResetPasswordStatesAndInputFields({ isSendingOtp: false, isOtpSent: true }, false);
                authToaster(res.message);
            } else {
                authToaster(res.message, "error");
            }
            updateResetPasswordStates({ isSendingOtp: false });
            return;
        }

        if (!resetPasswordStates.isOtpVerified) {
            const hasErrors = validateResetPasswordInputFields("password");
            if (hasErrors) return;
            updateResetPasswordStates({ isVerifyingOtp: true });
            const res = await verifyEmailOtp(resetPasswordInputFields.email.value, resetPasswordInputFields.otp.value);
            if (res.success) {
                authToaster(res.message, "success");
                updateResetPasswordStatesAndInputFields({ isOtpVerified: true }, false);
            } else {
                authToaster(res.message, "error");
            }
            updateResetPasswordStates({ isVerifyingOtp: false });
            return;
        }

        // validate Register inputs
        const hasErrors = validateResetPasswordInputFields();
        if (hasErrors) return;

        const resetPasswordData = {
            email: resetPasswordInputFields.email.value.trim(),
            enteredOtp: resetPasswordInputFields.otp.value.trim(),
            newPassword: resetPasswordInputFields.password.value.trim(),
        };

        updateResetPasswordStates({ isResettingPassword: true });
        const res = await resetPassword(resetPasswordData);
        if (res.success) {
            authToaster(res.message);
            updateResetPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: false, isOtpVerified: false }, true);
            navigate("/login");
        } else {
            if (res.message === "OTP expired, please resend") {
                updateResetPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: true, isOtpVerified: false }, true);
            }
            authToaster(res.message, "error");
        }
        updateResetPasswordStates({ isResettingPassword: false });
    };

    useEffect(() => {
        if (hasRemainingTimeFinished) {
            updateResetPasswordStatesAndInputFields({ isOtpSent: false, isResendingOtp: true, isOtpVerified: false }, true);
            authToaster("OTP expired, please resend", "error");
        }

        setResetPasswordInputFields((prev) => {
            if (!resetPasswordStates.isOtpSent || resetPasswordStates.isOtpVerified || hasRemainingTimeFinished) {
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
    }, [remainingSeconds, resetPasswordStates.isOtpSent, resetPasswordStates.isOtpVerified, hasRemainingTimeFinished]);

    return (
        <>
            {/* Heading */}
            <h2 className="text-2xl font-extrabold text-center mb-4">Forgot Password</h2>

            {/* Divider */}
            <DividerComp text="Reset your password" />

            <form onSubmit={handleResetPassword} className=" gap-4 space-y-4">
                {Object.entries(resetPasswordInputFields).map(([key, value]) => (
                    <div key={key} className={`${value.hidden ? "hidden" : ""}`.trim()}>
                        <InputFieldComponent
                            inputField={value}
                            setInputFields={setResetPasswordInputFields}
                            actionFunction={handleResetPasswordInputFieldsAction}
                        />
                    </div>
                ))}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={resetPasswordStates.isSendingOtp || resetPasswordStates.isVerifyingOtp || resetPasswordStates.isResettingPassword}
                    className="init-button flex justify-center items-center gap-2 w-full py-2 mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                    {(() => {
                        if (!resetPasswordStates.isOtpSent) {
                            return resetPasswordStates.isSendingOtp
                                ? resetPasswordStates.isResendingOtp
                                    ? loadingContent("Resending OTP...")
                                    : loadingContent("Sending OTP...")
                                : resetPasswordStates.isResendingOtp
                                    ? "Resend OTP"
                                    : "Send OTP";
                        }

                        if (!resetPasswordStates.isOtpVerified) {
                            return resetPasswordStates.isVerifyingOtp ? loadingContent("Verifying OTP...") : "Verify OTP";
                        }

                        return resetPasswordStates.isResettingPassword ? loadingContent("Resetting password...") : "Reset Password";
                    })()}
                </button>
            </form>

            {/* Sign In Link */}
            <p className="mt-4 text-center text-sm text-gray-400">
                Remember your password?{" "}
                <Link to="/login" className="text-blue-500 hover:text-blue-400">
                    Sign In
                </Link>
            </p>

            {resetPasswordStates.isOtpSent && (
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
