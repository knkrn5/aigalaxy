import { emailClient } from "../clients/emailClient.js";
import { getEmailTemplatesConfig, type EmailData } from "../configs/emailTemplatesConfigs.js";
import { ApiResponse } from "../dtos/apiResponse.js";

export class EmailService {
  static async sendEmail(toEmail: string, emailData: EmailData): Promise<ApiResponse> {
    if (!toEmail) {
      return new ApiResponse(400, false, "Email is required", null);
    }

    const { subject, html } = getEmailTemplatesConfig(emailData);

    const response = await emailClient({
      toEmail,
      subject,
      fallbackEmail: JSON.stringify(emailData, null, 2),
      template: () => html,
    });

    return new ApiResponse(200, true, "Email sent successfully", response);
  }
}
