import { otpTemplate } from "../templates/emailTemplates/otpTemplate.js";
import { WelcomeEmailTemplate } from "../templates/emailTemplates/welcomeEmailTemplate.js";

type OtpEmailData = {
  emailType: "otp";
  otp: number;
  otpFor: string;
};

type UserAgentEmailData = {
  emailType: "userAgent";
  sub: string;
  reason: string;
};

type WelcomeEmailData = {
  emailType: "welcome";
  firstName: string;
};

export type EmailData = OtpEmailData | UserAgentEmailData | WelcomeEmailData;

type EmailConfigReturnType = {
  subject: string;
  html: string;
};

export function getEmailTemplatesConfig(data: EmailData): EmailConfigReturnType {
  switch (data.emailType) {
    case "otp": {
      const excerpt = `Your one-time-password (OTP) for ${data.otpFor} is:`;

      return {
        subject: `${data.otp} is your Aigalaxy ${data.otpFor} OTP code`,
        html: otpTemplate(excerpt, data.otp),
      };
    }

    case "userAgent": {
      const excerpt =
        "We detected a new login to your account. If this was you, no action is needed. If you don't recognize this activity, please secure your account immediately.";

      return {
        subject: "New Login Detected on Your Aigalaxy Account",
        html: otpTemplate(excerpt, 0),
      };
    }

    case "welcome": {
      const subject = `Hey ${data.firstName}, Welcome to Aigalaxy!`;
      const excerpt =
        "Your ideas deserve a stage. Aigalaxy gives you the tools to debate smarter, brainstorm deeper, and think beyond limits — powered by AI.";

      return {
        subject,
        html: WelcomeEmailTemplate(subject, excerpt),
      };
    }

    default:
      throw new Error("Invalid email type");
  }
}
