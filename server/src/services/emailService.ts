import { emailClient } from "../clients/emailClient.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { otpTemplate } from "../templates/emailTemplates/otpTemplate.js";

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

export type EmailData = OtpEmailData | UserAgentEmailData;

type EmailConfigReturnType = {
  subject: string;
  excerpt: string;
  html: string;
};

function getEmailConfig(data: EmailData): EmailConfigReturnType {
  switch (data.emailType) {
    case "otp": {
      const excerpt = `Your one-time-password (OTP) for ${data.otpFor} is:`;

      return {
        subject: `${data.otp} is your Aigalaxy ${data.otpFor} OTP code`,
        excerpt,
        html: otpTemplate(excerpt, data.otp),
      };
    }

    case "userAgent": {
      const excerpt =
        "We detected a new login to your account. If this was you, no action is needed. If you don't recognize this activity, please secure your account immediately.";

      return {
        subject: "New Login Detected on Your Aigalaxy Account",
        excerpt,
        html: otpTemplate(excerpt, 0),
      };
    }

    default:
      throw new Error("Invalid email type");
  }
}

export class EmailService {
  static async sendEmail(toEmail: string, emailData: EmailData): Promise<ApiResponse> {
    if (!toEmail) {
      return new ApiResponse(400, false, "Email is required", null);
    }

    const { subject, html } = getEmailConfig(emailData);

    const response = await emailClient({
      toEmail,
      subject,
      fallbackEmail: JSON.stringify(emailData, null, 2),
      template: () => html,
    });

    return new ApiResponse(200, true, "Email sent successfully", response);
  }
}
