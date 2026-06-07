import nodemailer from 'nodemailer';
import twilio from 'twilio';

function createTransporter() {
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
          }
        : undefined
    });
  }

  return nodemailer.createTransport({
    streamTransport: true,
    newline: 'unix',
    buffer: true
  });
}

function createSmsClient() {
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
    return null;
  }

  return twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
}

export async function sendEmail({ to, subject, text, html }) {
  const transporter = createTransporter();

  const result = await transporter.sendMail({
    from: process.env.NOTIFICATION_FROM || 'GST Mitra <no-reply@gst-mitra.local>',
    to,
    subject,
    text,
    html
  });

  return {
    id: result.messageId,
    preview: result.message?.toString?.()
  };
}

export async function sendSms({ to, body }) {
  const smsClient = createSmsClient();

  if (!smsClient) {
    return {
      mocked: true,
      to,
      body
    };
  }

  return smsClient.messages.create({
    from: process.env.TWILIO_FROM_NUMBER,
    to,
    body
  });
}

export async function notifyModulePublished(module, users = []) {
  const recipients = users.filter((user) => user.email);

  await Promise.all(
    recipients.map((user) =>
      sendEmail({
        to: user.email,
        subject: `New GST Mitra module: ${module.title}`,
        text: `A new module is available: ${module.title}. ${module.description}`,
        html: `<p>A new GST Mitra module is available: <strong>${module.title}</strong></p><p>${module.description}</p>`
      })
    )
  );

  return { delivered: recipients.length };
}

export async function notifyCourseCompleted(user, module) {
  const emailPromise = user.email
    ? sendEmail({
        to: user.email,
        subject: `Course completed: ${module.title}`,
        text: `Congratulations ${user.name}, you completed ${module.title}.`,
        html: `<p>Congratulations ${user.name}, you completed <strong>${module.title}</strong>.</p>`
      })
    : Promise.resolve(null);

  const smsPromise = user.phone
    ? sendSms({
        to: user.phone,
        body: `GST Mitra: Congratulations ${user.name}, you completed ${module.title}.`
      })
    : Promise.resolve(null);

  const [email, sms] = await Promise.all([emailPromise, smsPromise]);
  return { email, sms };
}
