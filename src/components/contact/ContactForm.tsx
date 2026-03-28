"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ContactSchema = z.object({
  firstName: z.string().min(2, "Minimum 2 caractères"),
  email: z.string().email("Email invalide"),
  message: z.string().min(10, "Minimum 10 caractères"),
});

type ContactData = z.infer<typeof ContactSchema>;

const inputClass =
  "w-full bg-brand-black border border-brand-border rounded-sm px-4 py-3 font-inter text-brand-cream text-sm placeholder:text-brand-charcoal focus:outline-none focus:border-brand-gold transition-colors";

const labelClass = "block font-montserrat text-sm font-semibold text-brand-cream mb-2";

const errorClass = "mt-1 font-inter text-xs text-red-400";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactData>({
    resolver: zodResolver(ContactSchema),
  });

  async function onSubmit(data: ContactData) {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Erreur lors de l'envoi.");
      setSubmitSuccess(true);
      reset();
    } catch (e) {
      setSubmitError(
        e instanceof Error ? e.message : "Une erreur est survenue. Veuillez réessayer."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-bebas text-3xl tracking-wide text-brand-cream mb-1">
          Envoyez-nous un message
        </h2>
        <p className="font-inter text-sm text-brand-charcoal">
          Nous vous répondrons dans les plus brefs délais.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {submitSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-start gap-4 p-5 border border-brand-gold/30 rounded-sm bg-brand-gold/5"
            role="status"
            aria-live="polite"
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <CheckCircle size={28} className="text-brand-gold shrink-0 mt-0.5" />
            </motion.div>
            <div>
              <p className="font-montserrat font-semibold text-brand-cream text-sm">
                Message envoyé !
              </p>
              <p className="font-inter text-sm text-brand-charcoal mt-1">
                Merci ! Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div>
              <label htmlFor="contact-firstName" className={labelClass}>
                Votre prénom *
              </label>
              <input
                id="contact-firstName"
                type="text"
                autoComplete="given-name"
                {...register("firstName")}
                className={inputClass}
                placeholder="Ahmed"
                aria-invalid={!!errors.firstName}
              />
              {errors.firstName && (
                <p className={errorClass} role="alert">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Votre email *
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                {...register("email")}
                className={inputClass}
                placeholder="vous@exemple.fr"
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className={errorClass} role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className={labelClass}>
                Votre message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                {...register("message")}
                className={cn(inputClass, "resize-none")}
                placeholder="Bonjour, je souhaitais..."
                aria-invalid={!!errors.message}
              />
              {errors.message && (
                <p className={errorClass} role="alert">
                  {errors.message.message}
                </p>
              )}
            </div>

            {submitError && (
              <p className="font-inter text-sm text-red-400 p-3 border border-red-400/30 rounded-sm bg-red-400/5" role="alert">
                {submitError}
              </p>
            )}

            <Button type="submit" disabled={isSubmitting} className="gap-2 w-full sm:w-auto">
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Envoi en cours...
                </>
              ) : (
                "Envoyer le message"
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
