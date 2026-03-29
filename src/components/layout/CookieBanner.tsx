"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { cn } from "@/lib/utils";

const CONSENT_KEY = "cookie-consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function loadGoogleAnalytics(measurementId: string) {
  if (typeof window === "undefined") return;
  if (document.getElementById("ga-script")) return;

  const script1 = document.createElement("script");
  script1.id = "ga-script";
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer!.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      setVisible(true);
    } else if (stored === "accepted") {
      const gaId = process.env.NEXT_PUBLIC_GA_ID;
      if (gaId) loadGoogleAnalytics(gaId);
    }
  }, []);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    const gaId = process.env.NEXT_PUBLIC_GA_ID;
    if (gaId) loadGoogleAnalytics(gaId);
    setVisible(false);
  }

  function refuse() {
    localStorage.setItem(CONSENT_KEY, "refused");
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cookie-banner"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          role="dialog"
          aria-label="Bandeau de consentement aux cookies"
          className="fixed bottom-0 left-0 right-0 z-50 bg-brand-wood border-t border-brand-border shadow-2xl"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Cookie
              size={20}
              className="text-brand-gold shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
            <p className="font-inter text-sm text-brand-cream/90 flex-1 leading-relaxed">
              Ce site utilise des cookies fonctionnels indispensables à son
              fonctionnement. Des cookies analytiques (Google Analytics) peuvent
              être déposés{" "}
              <strong className="text-brand-cream font-medium">
                uniquement avec votre consentement
              </strong>
              .{" "}
              <Link
                href="/mentions-legales"
                className="underline underline-offset-2 hover:text-brand-gold transition-colors"
              >
                En savoir plus
              </Link>
            </p>
            <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
              <button
                onClick={refuse}
                className={cn(
                  "flex-1 sm:flex-none px-4 py-2.5 font-montserrat font-semibold text-sm rounded-sm",
                  "border border-brand-cream/30 text-brand-cream/70 hover:border-brand-cream/60 hover:text-brand-cream",
                  "transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold",
                  "min-h-[44px]"
                )}
                aria-label="Refuser les cookies analytiques"
              >
                Refuser
              </button>
              <button
                onClick={accept}
                className={cn(
                  "flex-1 sm:flex-none px-4 py-2.5 font-montserrat font-semibold text-sm rounded-sm",
                  "bg-brand-gold text-brand-wood hover:bg-[#b8845a]",
                  "transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold",
                  "min-h-[44px]"
                )}
                aria-label="Accepter les cookies analytiques"
              >
                Accepter
              </button>
              <button
                onClick={refuse}
                className="p-2 text-brand-cream/40 hover:text-brand-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Fermer le bandeau cookies"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useCookieConsent() {
  function resetConsent() {
    if (typeof window !== "undefined") {
      localStorage.removeItem(CONSENT_KEY);
      window.location.reload();
    }
  }
  return { resetConsent };
}
