import { useState } from "react";
import { CalendarIcon, Send, Phone, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { sectors } from "@/data/sectors";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const timeSlots = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
];

// The office keeps East Africa Time (UTC+3, no daylight saving).
const OFFICE_TZ = "Africa/Dar es Salaam";
const OFFICE_TZ_LABEL = "East Africa Time (EAT, UTC+3)";

const parseSlot = (slot: string) => {
  const [time, meridiem] = slot.split(" ");
  let [h, m] = time.split(":").map(Number);
  if (meridiem === "PM" && h !== 12) h += 12;
  if (meridiem === "AM" && h === 12) h = 0;
  return { h, m };
};

/** Convert an EAT slot on a given date into the visitor's local time string. */
const slotInVisitorTz = (date: Date, slot: string, visitorTz: string) => {
  const { h, m } = parseSlot(slot);
  // EAT is a fixed UTC+3 offset.
  const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), h - 3, m);
  return new Intl.DateTimeFormat("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: visitorTz,
  }).format(new Date(utc));
};

const shortTzName = (tz: string) =>
  new Intl.DateTimeFormat("en", { timeZoneName: "short", timeZone: tz })
    .formatToParts(new Date())
    .find((p) => p.type === "timeZoneName")?.value ?? tz;

const AppointmentForm = () => {
  const visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const visitorTzDiffers = visitorTz !== OFFICE_TZ;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState("");
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 12);
    if (digits.startsWith("255")) {
      const rest = digits.slice(3);
      return `+255 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6)}`.trim();
    }
    if (digits.startsWith("0")) {
      const rest = digits.slice(1);
      return `0${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6)}`.trim();
    }
    return digits;
  };

  const validatePhone = (val: string) => {
    const digits = val.replace(/\D/g, "");
    // Accept TZ numbers: 0XXXXXXXXX (10) or 255XXXXXXXXX (12)
    return /^(0\d{9}|255\d{9})$/.test(digits);
  };

  const validateEmail = (val: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Full name is required.";
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (phone.trim() && !validatePhone(phone)) {
      newErrors.phone = "Enter a valid Tanzanian number (e.g. 0625 807 831).";
    }
    if (!sector) newErrors.sector = "Please select a sector.";
    if (!date) newErrors.date = "Please pick a date.";
    if (!time) newErrors.time = "Please select a time.";
    if (!message.trim()) newErrors.message = "Please describe your legal matter.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("appointment_requests").insert({
        full_name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        sector,
        preferred_date: format(date!, "yyyy-MM-dd"),
        preferred_time: time,
        message: message.trim(),
      });

      if (error) throw error;

      toast.success(
        "Appointment request received! Our team will confirm your consultation shortly."
      );
      setName("");
      setEmail("");
      setPhone("");
      setSector("");
      setDate(undefined);
      setTime("");
      setMessage("");
      setErrors({});
    } catch (err) {
      console.error("Appointment request failed:", err);
      toast.error(
        "We couldn't submit your request. Please try again or call +255 625 807 831."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fieldError = (key: string) =>
    errors[key] ? (
      <p className="text-destructive text-xs mt-1">{errors[key]}</p>
    ) : null;

  return (
    <section id="appointment" className="py-24 bg-muted/40">
      <div className="container max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Schedule a Meeting
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-foreground">
            Request an Appointment
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-4" />
          <p className="mt-4 font-sans text-muted-foreground max-w-lg mx-auto">
            Fill in the form below and our team will get back to you to confirm
            your consultation.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-card border border-border rounded-lg p-8 space-y-6 shadow-sm"
        >
          <fieldset disabled={submitting} className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="appt-name" className="font-sans text-sm font-medium">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="appt-name"
              placeholder="e.g. John Mwamba"
              value={name}
              onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
              maxLength={100}
              className={errors.name ? "border-destructive" : ""}
            />
            {fieldError("name")}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="appt-email" className="font-sans text-sm font-medium">
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="appt-email"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
              maxLength={255}
              className={errors.email ? "border-destructive" : ""}
            />
            {fieldError("email")}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="appt-phone" className="font-sans text-sm font-medium">
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="appt-phone"
                type="tel"
                placeholder="0625 807 831"
                value={phone}
                onChange={(e) => {
                  setPhone(formatPhone(e.target.value));
                  setErrors((p) => ({ ...p, phone: "" }));
                }}
                maxLength={16}
                className={`pl-9 ${errors.phone ? "border-destructive" : ""}`}
              />
            </div>
            {fieldError("phone")}
          </div>

          {/* Sector */}
          <div className="space-y-2">
            <Label className="font-sans text-sm font-medium">
              Sector of Interest <span className="text-destructive">*</span>
            </Label>
            <Select value={sector} onValueChange={(v) => { setSector(v); setErrors((p) => ({ ...p, sector: "" })); }}>
              <SelectTrigger>
                <SelectValue placeholder="Select a sector" />
              </SelectTrigger>
              <SelectContent>
                {sectors.map((s) => (
                  <SelectItem key={s.slug} value={s.slug}>
                    {s.title}
                  </SelectItem>
                ))}
                <SelectItem value="general">General Inquiry</SelectItem>
              </SelectContent>
            </Select>
            {fieldError("sector")}
          </div>

          {/* Preferred Date & Time */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-sans text-sm font-medium">
                Preferred Date <span className="text-destructive">*</span>
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) =>
                      d < new Date(new Date().setHours(0, 0, 0, 0)) ||
                      d.getDay() === 0 ||
                      d.getDay() === 6
                    }
                    initialFocus
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
              {fieldError("date")}
            </div>

            <div className="space-y-2">
              <Label className="font-sans text-sm font-medium">
                Preferred Time <span className="text-destructive">*</span>
              </Label>
              <Select value={time} onValueChange={setTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((t) => (
                    <SelectItem key={t} value={t}>
                      {visitorTzDiffers && date
                        ? `${t} EAT — ${slotInVisitorTz(date, t, visitorTz)} your time`
                        : `${t} EAT`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-muted-foreground text-xs mt-1">
                All times are {OFFICE_TZ_LABEL}.
                {visitorTzDiffers && date && time && (
                  <>
                    {" "}Your selected slot is{" "}
                    <span className="font-semibold text-foreground">
                      {slotInVisitorTz(date, time, visitorTz)} {shortTzName(visitorTz)}
                    </span>{" "}
                    in your timezone ({visitorTz.replace(/_/g, " ")}).
                  </>
                )}
                {visitorTzDiffers && !date && (
                  <> Pick a date to see slots converted to your timezone ({visitorTz.replace(/_/g, " ")}).</>
                )}
              </p>
              {fieldError("time")}
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="appt-msg" className="font-sans text-sm font-medium">
              Additional Details
              <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="appt-msg"
              placeholder="Briefly describe your legal matter…"
              value={message}
              onChange={(e) => { setMessage(e.target.value); setErrors((p) => ({ ...p, message: "" })); }}
              className={errors.message ? "border-destructive" : ""}
              maxLength={1000}
              rows={3}
            />
            <p className="text-muted-foreground text-xs mt-1">{message.length}/1,000 characters</p>
            {fieldError("message")}
          </div>

          </fieldset>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-gold text-accent-foreground hover:brightness-110 font-sans font-semibold"
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting…
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" /> Submit Request
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default AppointmentForm;