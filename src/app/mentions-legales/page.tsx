import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — BarberShop Nanterre",
  description:
    "Mentions légales et politique de confidentialité du site BarberShop Nanterre.",
  alternates: {
    canonical: "/mentions-legales",
  },
  robots: {
    index: false,
  },
};

export default function MentionsLegalesPage() {
  return (
    <>
      {/* Page header */}
      <section className="pt-32 pb-10 bg-brand-black border-b border-brand-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-inter text-brand-charcoal text-sm mb-3 tracking-wide">
            <a href="/" className="hover:text-brand-gold transition-colors">Accueil</a>
            {" "}›{" "}
            <span className="text-brand-cream/60">Mentions légales</span>
          </p>
          <h1 className="font-bebas text-4xl sm:text-5xl tracking-wide text-brand-cream mb-3">
            Mentions légales
          </h1>
          <div className="w-16 h-px bg-brand-gold" />
        </div>
      </section>

      {/* Prose content */}
      <section className="py-14 bg-brand-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Éditeur */}
          <div className="space-y-4">
            <h2 className="font-bebas text-2xl tracking-wide text-brand-cream">
              Éditeur du site
            </h2>
            <div className="w-8 h-px bg-brand-gold/50" />
            <div className="font-inter text-brand-cream/70 text-sm leading-relaxed space-y-1">
              <p className="font-medium text-brand-cream">BarberShop</p>
              <p>1 Rue Paul Vaillant Couturier, 92000 Nanterre</p>
              <p>
                Téléphone :{" "}
                <span className="text-brand-charcoal">[TODO]</span>
              </p>
              <p>
                Email :{" "}
                <span className="text-brand-charcoal">[TODO]</span>
              </p>
              <p className="pt-2">
                <span className="font-medium text-brand-cream">
                  Responsable de publication :
                </span>{" "}
                Ahmed [NOM — TODO]
              </p>
            </div>
          </div>

          {/* Hébergeur */}
          <div className="space-y-4">
            <h2 className="font-bebas text-2xl tracking-wide text-brand-cream">
              Hébergeur
            </h2>
            <div className="w-8 h-px bg-brand-gold/50" />
            <div className="font-inter text-brand-cream/70 text-sm leading-relaxed space-y-1">
              <p className="font-medium text-brand-cream">Vercel Inc.</p>
              <p>340 Pine Street Suite 701</p>
              <p>San Francisco, CA 94104, USA</p>
              <p>
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gold hover:underline"
                >
                  https://vercel.com
                </a>
              </p>
            </div>
          </div>

          {/* Propriété intellectuelle */}
          <div className="space-y-4">
            <h2 className="font-bebas text-2xl tracking-wide text-brand-cream">
              Propriété intellectuelle
            </h2>
            <div className="w-8 h-px bg-brand-gold/50" />
            <p className="font-inter text-brand-cream/70 text-sm leading-relaxed">
              L&apos;ensemble du contenu de ce site (textes, images, graphismes) est la
              propriété exclusive de BarberShop, sauf mention contraire. Toute
              reproduction, représentation, modification, publication ou adaptation,
              totale ou partielle, de l&apos;un quelconque des éléments du site est
              interdite sans autorisation préalable écrite de BarberShop.
            </p>
          </div>

          {/* Données personnelles — RGPD */}
          <div className="space-y-4">
            <h2 className="font-bebas text-2xl tracking-wide text-brand-cream">
              Données personnelles (RGPD)
            </h2>
            <div className="w-8 h-px bg-brand-gold/50" />
            <div className="font-inter text-brand-cream/70 text-sm leading-relaxed space-y-4">
              <p>
                Conformément au Règlement Général sur la Protection des Données
                (RGPD) et à la loi Informatique et Libertés, vous disposez d&apos;un
                droit d&apos;accès, de rectification, de suppression et de portabilité
                de vos données personnelles. Pour exercer ces droits, contactez-nous
                à l&apos;adresse :{" "}
                <span className="text-brand-charcoal">[TODO — email]</span>.
              </p>
              <p>
                Les données collectées via le formulaire de contact et le formulaire
                de réservation sont utilisées{" "}
                <strong className="text-brand-cream font-medium">
                  uniquement pour répondre à vos demandes et gérer vos
                  rendez-vous
                </strong>
                . Elles ne sont pas transmises à des tiers.
              </p>
              <p>
                Aucune donnée personnelle n&apos;est stockée de façon permanente sur
                nos serveurs. Les informations de réservation transitent
                exclusivement par email et ne font l&apos;objet d&apos;aucun archivage en
                base de données.
              </p>
            </div>
          </div>

          {/* Cookies */}
          <div className="space-y-4">
            <h2 className="font-bebas text-2xl tracking-wide text-brand-cream">
              Cookies
            </h2>
            <div className="w-8 h-px bg-brand-gold/50" />
            <div className="font-inter text-brand-cream/70 text-sm leading-relaxed space-y-4">
              <p>
                Ce site utilise des{" "}
                <strong className="text-brand-cream font-medium">
                  cookies fonctionnels
                </strong>{" "}
                indispensables à son fonctionnement (mémorisation de vos
                préférences de navigation).
              </p>
              <p>
                Des{" "}
                <strong className="text-brand-cream font-medium">
                  cookies analytiques
                </strong>{" "}
                (Google Analytics) peuvent être déposés{" "}
                <strong className="text-brand-cream font-medium">
                  uniquement avec votre consentement explicite
                </strong>
                , que vous pouvez accorder ou retirer à tout moment via le
                bandeau cookies présent en bas de page.
              </p>

              {/* Cookie table */}
              <div className="overflow-x-auto mt-2">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-brand-border">
                      <th className="text-left py-2 pr-4 font-montserrat font-semibold text-brand-cream uppercase tracking-wider">
                        Cookie
                      </th>
                      <th className="text-left py-2 pr-4 font-montserrat font-semibold text-brand-cream uppercase tracking-wider">
                        Type
                      </th>
                      <th className="text-left py-2 font-montserrat font-semibold text-brand-cream uppercase tracking-wider">
                        Finalité
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border/40">
                    <tr>
                      <td className="py-2 pr-4 text-brand-cream font-medium">
                        cookie-consent
                      </td>
                      <td className="py-2 pr-4 text-brand-gold">Fonctionnel</td>
                      <td className="py-2 text-brand-cream/60">
                        Mémorise votre choix de consentement aux cookies.
                        Durée : session navigateur (localStorage).
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 text-brand-cream font-medium">
                        _ga, _ga_*
                      </td>
                      <td className="py-2 pr-4 text-brand-charcoal">
                        Analytique
                      </td>
                      <td className="py-2 text-brand-cream/60">
                        Google Analytics — mesure d&apos;audience anonymisée.
                        Déposé uniquement après consentement. Durée : 13 mois.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Liens utiles */}
          <div className="space-y-4">
            <h2 className="font-bebas text-2xl tracking-wide text-brand-cream">
              Liens utiles
            </h2>
            <div className="w-8 h-px bg-brand-gold/50" />
            <ul className="font-inter text-sm space-y-2">
              <li>
                <a
                  href="https://www.cnil.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gold hover:underline"
                >
                  CNIL — Commission Nationale de l&apos;Informatique et des Libertés
                </a>
              </li>
              <li>
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gold hover:underline"
                >
                  Politique de confidentialité de Google Analytics
                </a>
              </li>
            </ul>
          </div>

          {/* Last updated */}
          <p className="font-inter text-xs text-brand-charcoal border-t border-brand-border pt-8">
            Dernière mise à jour : mars 2025
          </p>
        </div>
      </section>
    </>
  );
}
