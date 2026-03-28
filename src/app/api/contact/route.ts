import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const ContactSchema = z.object({
  firstName: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type ContactData = z.infer<typeof ContactSchema>;

async function sendContactEmail(data: ContactData) {
  const apiKey = process.env.RESEND_API_KEY;
  const notificationEmail = process.env.BOOKING_NOTIFICATION_EMAIL;

  if (!apiKey) {
    console.log("[contact] RESEND_API_KEY not set — skipping email send");
    console.log("[contact] Contact data:", data);
    return;
  }

  if (!notificationEmail) {
    console.log("[contact] BOOKING_NOTIFICATION_EMAIL not set — skipping email send");
    return;
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);

  await resend.emails.send({
    from: "BarberShop Contact <noreply@[domain]>",
    to: notificationEmail,
    replyTo: data.email,
    subject: `Nouveau message de ${data.firstName} — BarberShop Nanterre`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;">
        <h2 style="margin-bottom:16px;">Nouveau message via le formulaire de contact</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
          <tr>
            <td style="padding:8px 12px;border:1px solid #ddd;color:#666;font-size:14px;width:120px;">Prénom</td>
            <td style="padding:8px 12px;border:1px solid #ddd;font-size:14px;font-weight:600;">${data.firstName}</td>
          </tr>
          <tr>
            <td style="padding:8px 12px;border:1px solid #ddd;color:#666;font-size:14px;">Email</td>
            <td style="padding:8px 12px;border:1px solid #ddd;font-size:14px;font-weight:600;">
              <a href="mailto:${data.email}" style="color:#C9956C;">${data.email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 12px;border:1px solid #ddd;color:#666;font-size:14px;vertical-align:top;">Message</td>
            <td style="padding:8px 12px;border:1px solid #ddd;font-size:14px;white-space:pre-wrap;">${data.message}</td>
          </tr>
        </table>
        <p style="color:#999;font-size:12px;">Répondez directement à cet email pour contacter ${data.firstName}.</p>
      </div>
    `,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = ContactSchema.parse(body);

    await sendContactEmail(data);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides", details: error.issues }, { status: 400 });
    }
    console.error("[contact] Unexpected error:", error);
    return NextResponse.json({ error: "Erreur serveur. Veuillez réessayer." }, { status: 500 });
  }
}
