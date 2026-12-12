import { motion, useInView } from "framer-motion";
import { useRef, useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  Send,
  Mail,
  MapPin,
  Phone,
  Copy,
  Check,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { personalInfo, emailjsConfig } from "@/data/portfolio-data";
import { useToast } from "@/hooks/use-toast";
import {
  SpotlightCard,
  SectionHeader,
} from "@/components/motion/MotionPrimitives";

const ContactSection = () => {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      toast({
        title: "Copied to clipboard",
        description: value,
      });
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard not available
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setSending(true);
    try {
      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey
      );
      setSent(true);
      toast({
        title: "Message sent! ✨",
        description: "Thanks for reaching out. I'll get back to you soon!",
      });
      formRef.current.reset();
      setTimeout(() => setSent(false), 4000);
    } catch {
      toast({
        title: "Oops!",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const contactDetails = [
    {
      key: "email",
      title: "Email",
      icon: Mail,
      value: personalInfo.email,
      copyable: true,
      color: "text-violet-400",
    },
    {
      key: "phone",
      title: "Phone",
      icon: Phone,
      value: personalInfo.phone,
      copyable: true,
      color: "text-cyan-400",
    },
    {
      key: "location",
      title: "Location",
      icon: MapPin,
      value: personalInfo.location,
      copyable: false,
      color: "text-emerald-400",
    },
  ];

  return (
    <section id="contact" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="04"
          eyebrow="Let's Connect"
          title="Get In Touch"
          subtitle="Have a project in mind, an AI idea to prototype, or an opportunity to discuss? Drop me a message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Contact Info Column */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-4"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {contactDetails.map((item) => (
              <SpotlightCard key={item.key} className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                      <item.icon size={20} className={item.color} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {item.title}
                      </p>
                      <p className="text-sm sm:text-base font-medium text-foreground truncate">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.value)}
                      aria-label={`Copy ${item.title}`}
                      className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/25 transition-colors shrink-0"
                    >
                      {copiedKey === item.key ? (
                        <Check size={15} className="text-emerald-400" />
                      ) : (
                        <Copy size={15} />
                      )}
                    </button>
                  )}
                </div>
              </SpotlightCard>
            ))}

            {/* Availability Note Card */}
            <SpotlightCard
              spotlightColor="hsla(160, 84%, 45%, 0.16)"
              className="p-6 flex-1 flex flex-col justify-center"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="font-heading text-sm font-semibold text-white">
                  Open to Collaborations &amp; Roles
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Typically responds within 24 hours. Happy to chat about
                full-stack engineering, AI agents, or freelance builds.
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <SpotlightCard className="p-7 sm:p-8 h-full">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                      Name
                    </label>
                    <input
                      name="user_name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-400/70 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20 transition-all"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                      Email
                    </label>
                    <input
                      name="user_email"
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-cyan-400/70 focus:bg-white/[0.05] focus:ring-2 focus:ring-cyan-500/20 transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                    Subject
                  </label>
                  <input
                    name="subject"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-400/70 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20 transition-all"
                    placeholder="What are we building?"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-400/70 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20 transition-all resize-none"
                    placeholder="Tell me about your project or idea..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3.5 rounded-xl font-heading font-semibold text-white flex items-center justify-center gap-2 shadow-[0_0_28px_hsla(263,90%,66%,0.35)] hover:brightness-110 transition-all disabled:opacity-60"
                  style={{ background: "var(--gradient-primary)" }}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {sending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending Message...
                    </>
                  ) : sent ? (
                    <>
                      <CheckCircle2 size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={17} />
                    </>
                  )}
                </motion.button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
