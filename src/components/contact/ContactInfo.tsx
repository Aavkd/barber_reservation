import { MapPin, Phone, Mail, Clock } from "lucide-react";

const hours = [
  { day: "Lundi", time: null },
  { day: "Mardi", time: "10:00 – 20:00" },
  { day: "Mercredi", time: "10:00 – 20:00" },
  { day: "Jeudi", time: "10:00 – 20:00" },
  { day: "Vendredi", time: "10:00 – 20:00" },
  { day: "Samedi", time: "10:00 – 20:00" },
  { day: "Dimanche", time: "10:00 – 20:00" },
];

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="font-bebas text-2xl tracking-wide text-brand-cream">
          Informations
        </h2>

        <div className="flex items-start gap-3">
          <MapPin size={18} className="text-brand-gold mt-0.5 shrink-0" />
          <div>
            <p className="font-inter text-sm text-brand-cream font-medium">Adresse</p>
            <p className="font-inter text-sm text-brand-charcoal leading-relaxed">
              1 Rue Paul Vaillant Couturier
              <br />
              92000 Nanterre
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone size={18} className="text-brand-gold mt-0.5 shrink-0" />
          <div>
            <p className="font-inter text-sm text-brand-cream font-medium">Téléphone</p>
            <a
              href="tel:[TODO]"
              className="font-inter text-sm text-brand-charcoal hover:text-brand-gold transition-colors"
            >
              [TODO]
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail size={18} className="text-brand-gold mt-0.5 shrink-0" />
          <div>
            <p className="font-inter text-sm text-brand-cream font-medium">Email</p>
            <a
              href="mailto:[TODO]"
              className="font-inter text-sm text-brand-charcoal hover:text-brand-gold transition-colors"
            >
              [TODO]
            </a>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-brand-gold" />
          <h2 className="font-bebas text-2xl tracking-wide text-brand-cream">
            Horaires
          </h2>
        </div>

        <table className="w-full" aria-label="Horaires d'ouverture">
          <tbody>
            {hours.map(({ day, time }) => (
              <tr
                key={day}
                className="border-b border-brand-border last:border-0"
              >
                <td className="py-2 pr-4 font-inter text-sm font-medium text-brand-cream">
                  {day}
                </td>
                <td
                  className={`py-2 font-inter text-sm text-right ${
                    time === null ? "text-red-400 font-semibold" : "text-brand-charcoal"
                  }`}
                >
                  {time === null ? "Fermé" : time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
