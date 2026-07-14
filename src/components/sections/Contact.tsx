import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SocialIcons } from "@/components/SocialIcons";

type Status = "idle" | "sending" | "sent";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Hook this up to your backend / EmailJS / Formspree endpoint.
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1200);
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="section-container">
        <Reveal>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-light">
            Contact
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Let's work together
          </h2>
          <p className="mt-3 max-w-xl text-slate-400">
            Have an opportunity, internship, or project in mind? I'd love to
            hear from you.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact info */}
          <Reveal delay={0.05}>
            <Card className="h-full">
              <CardContent className="pt-5">
                <div className="space-y-5">
                  <a
                    href="mailto:baludhiva22@gmail.com"
                    className="flex items-center gap-3 text-slate-300 hover:text-accent-light"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
                      <Mail size={17} />
                    </span>
                    baludhiva22@gmail.com
                  </a>
                  <a
                    href="tel:8610430800"
                    className="flex items-center gap-3 text-slate-300 hover:text-accent-light"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
                      <Phone size={17} />
                    </span>
                    +91 86104 30800
                  </a>
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
                      <MapPin size={17} />
                    </span>
                    Chennai, Tamil Nadu, India
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-6">
                  <p className="mb-3 text-sm font-semibold text-white">
                    Find me on
                  </p>
                  <SocialIcons />
                </div>

                {/* Map placeholder */}
                <div className="mt-6 flex h-40 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-sm text-slate-500">
                  Google Maps location placeholder
                </div>
              </CardContent>
            </Card>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <Card className="h-full">
              <CardContent className="pt-5">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm text-slate-300">
                      Name
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:border-accent/50 focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm text-slate-300">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:border-accent/50 focus:outline-none"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm text-slate-300">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:border-accent/50 focus:outline-none"
                      placeholder="Tell me a bit about the opportunity..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
                    {status === "idle" && (
                      <>
                        <Send size={16} className="mr-2" /> Send Message
                      </>
                    )}
                    {status === "sending" && (
                      <>
                        <Loader2 size={16} className="mr-2 animate-spin" /> Sending...
                      </>
                    )}
                    {status === "sent" && (
                      <>
                        <CheckCircle2 size={16} className="mr-2" /> Sent!
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
