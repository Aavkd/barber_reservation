export function MapEmbed() {
  const mapUrl =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ??
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2623.8!2d2.2141!3d48.8954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e665a7b1d4c3b1%3A0x0!2s1+Rue+Paul+Vaillant+Couturier%2C+92000+Nanterre!5e0!3m2!1sfr!2sfr!4v0";

  return (
    <div className="w-full h-64 md:h-full min-h-[320px] rounded-sm overflow-hidden border border-brand-border">
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="BarberShop Nanterre — 1 Rue Paul Vaillant Couturier"
        aria-label="Carte Google Maps — BarberShop Nanterre"
      />
    </div>
  );
}
