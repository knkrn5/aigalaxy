import nodemailer from "nodemailer";
import { EnvConfig } from "../configs/envConfigs.js";

type EmailPropsTypes = {
  toEmail: string | string[];
  subject: string;
  fallbackEmail: string;
  template: () => string;
};

const transporter = nodemailer.createTransport({
  host: EnvConfig.envs.EMAIL_HOST,
  port: Number(EnvConfig.envs.EMAIL_PORT),
  secure: true, // true for port 465 (SSL), false for port 587 (STARTTLS)
  auth: {
    user: EnvConfig.envs.EMAIL_FROM,
    pass: EnvConfig.envs.EMAIL_PASS,
  },
} as nodemailer.TransportOptions);

export const emailClient = async ({ toEmail, subject, fallbackEmail, template }: EmailPropsTypes): Promise<void> => {
  const mailOptions = {
    from: `"Aigalaxy.tech" <${EnvConfig.envs.EMAIL_FROM}>`,
    to: toEmail,
    subject: `${subject} `,
    text: `${fallbackEmail}`,
    html: template(),
  };

  await transporter.sendMail(mailOptions);
};
