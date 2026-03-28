import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const BookingSchema = z.object({
  service: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeSlot: z.string().regex(/^\d{2}:\d{2}$/),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email(),
  notes: z.string().optional(),
});

type BookingData = z.infer<typeof BookingSchema>;

async function sendEmails(data: BookingData) {
  const apiKey = process.env.RESEND_API_KEY;
  const notificationEmail = process.env.BOOKING_NOTIFICATION_EMAIL;

  if (!apiKey) {
    console.log("[booking] RESEND_API_KEY not set — skipping email send");
    console.log("[booking] Booking data:", data);
    return;
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);

  const FRENCH_MONTHS = [
    "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre",
  ];
  const d = new Date(data.date + "T12:00:00");
  const formattedDate = `${d.getDate()} ${FRENCH_MONTHS[d.getMonth()]} ${d.getFullYear()}`;

  await resend.emails.send({
    from: "BarberShop Nanterre <noreply@[domain]>",
    to: data.email,
    subject: `Confirmation de votre RDV — ${formattedDate} à ${data.timeSlot}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0D0D0D;color:#F0EDE8;padding:32px;border-radius:4px;">
        <h1 style="font-size:24px;margin-bottom:8px;color:#C9956C;">Votre rendez-vous est confirmé !</h1>
        <p style="color:#aaa;margin-bottom:24px;">Merci ${data.firstName}, votre réservation a bien été enregistrée.</p>
        <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
          ${[
            ["Service", data.service],
            ["Date", `${formattedDate}`],
            ["Heure", data.timeSlot],
            ["Nom", `${data.firstName} ${data.lastName}`],
            ["Téléphone", data.phone],
            ...(data.notes ? [["Notes", data.notes]] : []),
          ].map(([k, v]) => `
            <tr>
              <td style="padding:8px 12px;border:1px solid #1F1F1F;color:#aaa;font-size:14px;">${k}</td>
              <td style="padding:8px 12px;border:1px solid #1F1F1F;color:#F0EDE8;font-size:14px;font-weight:600;">${v}</td>
            </tr>
          `).join("")}
        </table>
        <p style="color:#aaa;font-size:13px;">📍 1 Rue Paul Vaillant Couturier, 92000 Nanterre</p>
        <p style="color:#aaa;font-size:13px;">🕙 Ouvert du mardi au dimanche, 10h–20h</p>
        <hr style="border:none;border-top:1px solid #1F1F1F;margin:24px 0;" />
        <p style="color:#666;font-size:12px;">BarberShop Nanterre — À très bientôt !</p>
      </div>
    `,
  });

  if (notificationEmail) {
    await resend.emails.send({
      from: "BarberShop Réservations <noreply@[domain]>",
      to: notificationEmail,
      subject: `Nouvelle réservation — ${data.firstName} ${data.lastName} le ${formattedDate}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;">
          <h2>Nouvelle réservation reçue</h2>
          <table style="width:100%;border-collapse:collapse;">
            ${[
              ["Nom", `${data.firstName} ${data.lastName}`],
              ["Service", data.service],
              ["Date", `${formattedDate} à ${data.timeSlot}`],
              ["Téléphone", data.phone],
              ["Email", data.email],
              ...(data.notes ? [["Notes", data.notes]] : []),
            ].map(([k, v]) => `
              <tr>
                <td style="padding:6px 10px;border:1px solid #ddd;color:#666;font-size:14px;">${k}</td>
                <td style="padding:6px 10px;border:1px solid #ddd;font-size:14px;font-weight:600;">${v}</td>
              </tr>
            `).join("")}
          </table>
        </div>
      `,
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = BookingSchema.parse(body);

    await sendEmails(data);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides", details: error.issues }, { status: 400 });
    }
    console.error("[booking] Unexpected error:", error);
    return NextResponse.json({ error: "Erreur serveur. Veuillez réessayer." }, { status: 500 });
  }
}
