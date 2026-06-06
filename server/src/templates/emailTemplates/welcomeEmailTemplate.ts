export function WelcomeEmailTemplate(subject: string, excerpt: string): string {
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const year = new Date().getFullYear();

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${subject}</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; background-color: #f5f5f5;">
      <div style="max-width: 600px; margin: 20px auto; padding: 0; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">

        <!-- Header -->
        <div style="background-color: #2d89ef; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600; font-family: 'Times New Roman', serif;">AIGALAXY</h1>
        </div>

        <!-- Content -->
        <div style="padding: 30px 25px;">
          <p style="font-size: 14px; color: #777777; margin: 0 0 20px 0;">${date}</p>

          <h2 style="font-size: 22px; font-weight: 600; color: #2d89ef; margin: 0 0 20px 0;">${subject}</h2>

          <!-- Excerpt -->
          <div style="background: linear-gradient(135deg, #eef6ff 0%, #f5f0ff 100%); border-radius: 10px; padding: 20px 22px; margin: 0 0 24px 0; border-left: 4px solid #2d89ef;">
            <p style="font-size: 15px; color: #2c3e6b; margin: 0; line-height: 1.75; font-style: italic;">
              &ldquo;${excerpt}&rdquo;
            </p>
          </div>

          <!-- Feature highlight -->
          <div style="margin: 0 0 28px 0; padding: 16px 20px; background-color: #f0f7ff; border: 1px solid #bfdbfe; border-radius: 8px; text-align: center;">
            <p style="font-size: 15px; font-weight: 600; color: #1e40af; margin: 0;">🤖 AI Powered Debates and BrainStorming</p>
          </div>

          <!-- CTA -->
          <div style="text-align: center; margin: 0 0 28px 0;">
            <a href="https://debate.aigalaxy.tech" style="display: inline-block; padding: 13px 32px; background-color: #2d89ef; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 15px; font-weight: 600;">
              Start Exploring →
            </a>
          </div>

          <p style="font-size: 14px; color: #777777; margin: 0; line-height: 1.6;">
            Need help getting started? Reply to this email or visit our
            <a href="https://debate.aigalaxy.tech/help" style="color: #2d89ef; text-decoration: none;">Help Center</a>.
          </p>
        </div>

        <!-- Footer -->
        <div style="padding: 15px; text-align: center; background-color: #2d89ef; border-radius: 0 0 8px 8px;">
          <p style="font-size: 13px; color: #cce4fb; margin: 0 0 8px 0;">
            &copy; ${year} <a href="https://debate.aigalaxy.tech" style="color: #ffffff; text-decoration: none; font-weight: 600;">Aigalaxy</a>. All rights reserved.
          </p>
          <div>
            <a href="https://debate.aigalaxy.tech/privacy" style="color: #cce4fb; text-decoration: none; font-size: 12px; margin: 0 8px;">Privacy Policy</a>
            <a href="https://debate.aigalaxy.tech/terms" style="color: #cce4fb; text-decoration: none; font-size: 12px; margin: 0 8px;">Terms of Service</a>
            <a href="https://debate.aigalaxy.tech/contact" style="color: #cce4fb; text-decoration: none; font-size: 12px; margin: 0 8px;">Contact Us</a>
          </div>
        </div>

      </div>
    </body>
    </html>
  `;
}
