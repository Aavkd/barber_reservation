"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Loader2, ChevronLeft, ChevronRight, CalendarDays, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const BookingSchema = z.object({
  service: z.string().min(1, "Veuillez choisir un service"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date invalide"),
  timeSlot: z.string().regex(/^\d{2}:\d{2}$/, "Veuillez choisir un créneau"),
  firstName: z.string().min(2, "Minimum 2 caractères"),
  lastName: z.string().min(2, "Minimum 2 caractères"),
  phone: z.string().min(10, "Numéro invalide"),
  email: z.string().email("Email invalide"),
  notes: z.string().optional(),
});

type BookingData = z.infer<typeof BookingSchema>;

const SERVICES = [
  { value: "Coupe Homme", label: "Coupe Homme — à partir de 10€" },
  { value: "Taille de Barbe", label: "Taille de Barbe — à partir de 8€" },
  { value: "Coupe + Barbe", label: "Coupe + Barbe — à partir de 15€" },
  { value: "Coupe + Barbe + Soin", label: "Coupe + Barbe + Soin — 15€" },
  { value: "Dégradé / Fade", label: "Dégradé / Fade — à partir de 12€" },
  { value: "Soin du Visage", label: "Soin du Visage — à partir de 5€" },
];

function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let h = 10; h < 20; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    if (h < 19 || (h === 19 && 30 <= 30)) {
      slots.push(`${String(h).padStart(2, "0")}:30`);
    }
  }
  return slots.filter((s) => {
    const [hh] = s.split(":").map(Number);
    return hh < 20 || (hh === 19);
  });
}

const TIME_SLOTS = generateTimeSlots().filter((s) => s <= "19:30");

function getTodayStr(): string {
  return new Date().toISOString().split("T")[0];
}

function isMonday(dateStr: string): boolean {
  if (!dateStr) return false;
  const d = new Date(dateStr + "T12:00:00");
  return d.getDay() === 1;
}

function isPastSlot(dateStr: string, slot: string): boolean {
  if (!dateStr) return false;
  const today = getTodayStr();
  if (dateStr > today) return false;
  if (dateStr < today) return true;
  const now = new Date();
  const [hh, mm] = slot.split(":").map(Number);
  return now.getHours() > hh || (now.getHours() === hh && now.getMinutes() >= mm);
}

const FRENCH_DAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const FRENCH_MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00");
  return `${FRENCH_DAYS[d.getDay()]} ${d.getDate()} ${FRENCH_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.3, ease: "easeOut" as const } },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0, transition: { duration: 0.2 } }),
};

const inputClass =
  "w-full bg-brand-black border border-brand-border rounded-sm px-4 py-3 font-inter text-brand-cream text-sm placeholder:text-brand-charcoal focus:outline-none focus:border-brand-gold transition-colors";

const labelClass = "block font-montserrat text-sm font-semibold text-brand-cream mb-2";

const errorClass = "mt-1 font-inter text-xs text-red-400";

export function BookingForm() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedData, setConfirmedData] = useState<BookingData | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BookingData>({
    resolver: zodResolver(BookingSchema),
    defaultValues: { service: "", date: "", timeSlot: "", firstName: "", lastName: "", phone: "", email: "", notes: "" },
  });

  const selectedDate = watch("date");
  const selectedTimeSlot = watch("timeSlot");

  async function goNext(fields: (keyof BookingData)[]) {
    const valid = await trigger(fields as Parameters<typeof trigger>[0]);
    if (valid) {
      setDirection(1);
      setStep((s) => s + 1);
    }
  }

  function goBack() {
    setDirection(-1);
    setStep((s) => s - 1);
  }

  async function onSubmit(data: BookingData) {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.message ?? "Erreur lors de la réservation.");
      }
      setConfirmedData(data);
      setDirection(1);
      setStep(4);
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const progressPercent = ((step - 1) / 3) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      {step < 4 && (
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {["Service", "Date & Heure", "Coordonnées", "Confirmation"].map((label, i) => (
              <span
                key={label}
                className={cn(
                  "font-montserrat text-xs font-semibold",
                  i + 1 === step ? "text-brand-gold" : i + 1 < step ? "text-brand-gold/60" : "text-brand-charcoal"
                )}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="h-1 w-full bg-brand-border rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand-gold rounded-full"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4, ease: "easeInOut" as const }}
            />
          </div>
          <p className="mt-2 font-inter text-xs text-brand-charcoal text-right">
            Étape {step} / 3
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div
              key="step1"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              <div>
                <h2 className="font-bebas text-3xl tracking-wide text-brand-cream mb-1">
                  Choisissez un service
                </h2>
                <p className="font-inter text-sm text-brand-charcoal">
                  Quelle prestation souhaitez-vous ?
                </p>
              </div>

              <div>
                <label htmlFor="service" className={labelClass}>
                  Prestation *
                </label>
                <select
                  id="service"
                  {...register("service")}
                  className={cn(inputClass, "cursor-pointer")}
                  style={{ backgroundColor: "#0D0D0D" }}
                  aria-invalid={!!errors.service}
                >
                  <option value="">Sélectionnez une prestation</option>
                  {SERVICES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                {errors.service && <p className={errorClass}>{errors.service.message}</p>}
              </div>

              <div className="flex justify-end">
                <Button type="button" onClick={() => goNext(["service"])} className="gap-2">
                  Suivant
                  <ChevronRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              <div>
                <h2 className="font-bebas text-3xl tracking-wide text-brand-cream mb-1">
                  Date & Créneau
                </h2>
                <p className="font-inter text-sm text-brand-charcoal">
                  Disponible du mardi au dimanche, de 10h à 20h
                </p>
              </div>

              <div>
                <label htmlFor="date" className={labelClass}>
                  <CalendarDays size={14} className="inline mr-1 mb-0.5" />
                  Quand souhaitez-vous venir ? *
                </label>
                <input
                  id="date"
                  type="date"
                  min={getTodayStr()}
                  {...register("date")}
                  onChange={(e) => {
                    setValue("date", e.target.value, { shouldValidate: true });
                    setValue("timeSlot", "", { shouldValidate: false });
                  }}
                  className={cn(inputClass, "cursor-pointer")}
                  style={{ colorScheme: "dark" }}
                  aria-invalid={!!errors.date}
                />
                {isMonday(selectedDate) && (
                  <p className="mt-1 font-inter text-xs text-red-400">
                    Le salon est fermé le lundi. Veuillez choisir un autre jour.
                  </p>
                )}
                {errors.date && !isMonday(selectedDate) && (
                  <p className={errorClass}>{errors.date.message}</p>
                )}
              </div>

              {selectedDate && !isMonday(selectedDate) && (
                <div>
                  <label className={labelClass}>
                    <Clock size={14} className="inline mr-1 mb-0.5" />
                    Choisissez un horaire *
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const past = isPastSlot(selectedDate, slot);
                      const selected = selectedTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={past}
                          onClick={() => setValue("timeSlot", slot, { shouldValidate: true })}
                          className={cn(
                            "py-2 px-1 rounded-sm font-inter text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold min-h-[44px]",
                            selected
                              ? "bg-brand-gold text-brand-wood font-semibold"
                              : past
                              ? "bg-brand-border/30 text-brand-charcoal/40 cursor-not-allowed"
                              : "bg-brand-border text-brand-cream hover:border-brand-gold hover:text-brand-gold border border-transparent"
                          )}
                          aria-pressed={selected}
                          aria-label={`Créneau ${slot}`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p className={errorClass}>{errors.timeSlot.message}</p>
                  )}
                </div>
              )}

              <div className="flex justify-between">
                <Button type="button" variant="secondary" onClick={goBack} className="gap-2">
                  <ChevronLeft size={16} />
                  Retour
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    if (isMonday(selectedDate)) {
                      trigger("date");
                      return;
                    }
                    goNext(["date", "timeSlot"]);
                  }}
                  className="gap-2"
                >
                  Suivant
                  <ChevronRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              <div>
                <h2 className="font-bebas text-3xl tracking-wide text-brand-cream mb-1">
                  Vos coordonnées
                </h2>
                <p className="font-inter text-sm text-brand-charcoal">
                  Pour confirmer votre réservation
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className={labelClass}>Prénom *</label>
                  <input id="firstName" type="text" autoComplete="given-name" {...register("firstName")} className={inputClass} aria-invalid={!!errors.firstName} />
                  {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>Nom *</label>
                  <input id="lastName" type="text" autoComplete="family-name" {...register("lastName")} className={inputClass} aria-invalid={!!errors.lastName} />
                  {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>Téléphone *</label>
                <input id="phone" type="tel" autoComplete="tel" {...register("phone")} className={inputClass} placeholder="06 00 00 00 00" aria-invalid={!!errors.phone} />
                {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>Email *</label>
                <input id="email" type="email" autoComplete="email" {...register("email")} className={inputClass} placeholder="vous@exemple.fr" aria-invalid={!!errors.email} />
                {errors.email && <p className={errorClass}>{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="notes" className={labelClass}>
                  Notes / Demandes spéciales{" "}
                  <span className="font-normal text-brand-charcoal">(optionnel)</span>
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  {...register("notes")}
                  className={cn(inputClass, "resize-none")}
                  placeholder="Précisez votre style souhaité, questions particulières..."
                />
              </div>

              {submitError && (
                <p className="font-inter text-sm text-red-400 p-3 border border-red-400/30 rounded-sm bg-red-400/5">
                  {submitError}
                </p>
              )}

              <div className="flex justify-between">
                <Button type="button" variant="secondary" onClick={goBack} className="gap-2">
                  <ChevronLeft size={16} />
                  Retour
                </Button>
                <Button type="submit" disabled={isSubmitting} className="gap-2 min-w-36">
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Envoi...
                    </>
                  ) : (
                    "Confirmer ✓"
                  )}
                </Button>
              </div>
            </motion.div>
          )}

          {step === 4 && confirmedData && (
            <motion.div
              key="step4"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="text-center space-y-6 py-4"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 15 }}
                className="flex justify-center"
              >
                <CheckCircle size={72} className="text-brand-gold" strokeWidth={1.2} />
              </motion.div>

              <div>
                <h2 className="font-bebas text-4xl tracking-wide text-brand-cream mb-2">
                  Votre rendez-vous est confirmé !
                </h2>
                <p className="font-inter text-brand-charcoal text-sm">
                  Un email de confirmation vous a été envoyé à{" "}
                  <span className="text-brand-cream font-medium">{confirmedData.email}</span>.
                  À très bientôt chez BarberShop !
                </p>
              </div>

              <div className="border border-brand-border rounded-sm p-5 text-left space-y-3 max-w-sm mx-auto">
                <h3 className="font-montserrat font-semibold text-brand-cream text-sm uppercase tracking-wider mb-3">
                  Récapitulatif
                </h3>
                {[
                  { label: "Service", value: confirmedData.service },
                  { label: "Date", value: formatDate(confirmedData.date) },
                  { label: "Heure", value: confirmedData.timeSlot },
                  { label: "Nom", value: `${confirmedData.firstName} ${confirmedData.lastName}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span className="font-inter text-sm text-brand-charcoal">{label}</span>
                    <span className="font-inter text-sm text-brand-cream font-medium text-right">{value}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/"
                className="inline-block font-montserrat font-semibold text-sm text-brand-gold hover:text-brand-gold/80 transition-colors"
              >
                ← Retour à l'accueil
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
