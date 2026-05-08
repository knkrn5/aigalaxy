import nodemailer from "nodemailer";

process.loadEnvFile(".env");

type EmailPropsTypes = {
  toEmail: string | string[];
  subject: string;
  fallbackEmail: string;
  template: () => string;
};

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: true, // true for port 465 (SSL), false for port 587 (STARTTLS)
  auth: {
    user: process.env.EMAIL_FROM,
    pass: process.env.EMAIL_PASS,
  },
} as nodemailer.TransportOptions);

export const emailClient = async ({ toEmail, subject, fallbackEmail, template }: EmailPropsTypes): Promise<void> => {
  const mailOptions = {
    from: `"Aigalaxy.tech" <${process.env.EMAIL_FROM}>`,
    to: toEmail,
    subject: `${subject} `,
    text: `${fallbackEmail}`,
    html: template(),
  };

  await transporter.sendMail(mailOptions);
};


// await emailClient({
//   toEmail: "xkaranx5@gmail.com",
//   subject: "Test Email from karan.email",
//   fallbackEmail: "This is a fallback email content.",
//   template: () => "<h1>Hello from karan!</h1><p>This is a test email.</p>",
// });
