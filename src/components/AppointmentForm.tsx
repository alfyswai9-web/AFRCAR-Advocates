import { useState } from "react";
import { CalendarIcon, Send } from "lucide-react";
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

const timeSlots = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
];

const AppointmentForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sector, setSector] = useState("");
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !sector || !date || !time) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      toast.success("Appointment request submitted! We'll confirm shortly.");
      setName("");
      setEmail("");
      setSector("");
      setDate(undefined);
      setTime("");
      setMessage("");
      setSubmitting(false);
    }, 1000);
  };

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
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="appt-name" className="font-sans text-sm font-medium">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="appt-name"
              placeholder="e.g. John Mwamba"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
            />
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
              onChange={(e) => setEmail(e.target.value)}
              maxLength={255}
            />
          </div>

          {/* Sector */}
          <div className="space-y-2">
            <Label className="font-sans text-sm font-medium">
              Sector of Interest <span className="text-destructive">*</span>
            </Label>
            <Select value={sector} onValueChange={setSector}>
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
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="appt-msg" className="font-sans text-sm font-medium">
              Additional Details
            </Label>
            <Textarea
              id="appt-msg"
              placeholder="Briefly describe your legal matter…"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={1000}
              rows={3}
            />
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-gold text-accent-foreground hover:brightness-110 font-sans font-semibold"
          >
            {submitting ? "Submitting…" : (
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