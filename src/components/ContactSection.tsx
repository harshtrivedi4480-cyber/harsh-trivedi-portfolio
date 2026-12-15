import { Github, Linkedin, Mail, Phone, ExternalLink, Code2, Send, MapPin, Copy, Check, Download } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

const EMAIL = "harshtrivedi4480@gmail.com";
const PHONE = "+91 8005992078";
const PHONE_TEL = "+918005992078";
const GITHUB_URL = "https://github.com/harshtrivedi4480-cyber";
const LINKEDIN_URL = "https://www.linkedin.com/in/harsh-trivedi-6b972539/";

const contacts = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Phone, label: "Phone", value: PHONE, href: `tel:${PHONE_TEL}` },
  { icon: Github, label: "GitHub", value: "harshtrivedi4480-cyber", href: GITHUB_URL },
  { icon: Linkedin, label: "LinkedIn", value: "Harsh Trivedi", href: LINKEDIN_URL },
];

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSendViaGmail = () => {
    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`, "_blank");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) { console.error("Unable to copy email:", error); }
  };

  const handleDownloadVCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:Harsh Trivedi",
      "N:Trivedi;Harsh;;;",
      "TITLE:Software Developer & Full Stack Web Developer",
      `EMAIL;TYPE=INTERNET:${EMAIL}`,
      `TEL;TYPE=CELL:${PHONE_TEL}`,
      `URL:${GITHUB_URL}`,
      `URL:${LINKEDIN_URL}`,
      "ADR;TYPE=HOME:;;;Udaipur;Rajasthan;;India",
      "END:VCARD",
    ].join("\n");
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Harsh-Trivedi.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-2 text-foreground">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-primary/50 rounded mb-4" />
          <p className="text-muted-foreground mb-10 max-w-lg">
            Have a project in mind or want to collaborate? Let's connect!
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 max-w-6xl mx-auto">
          {/* Send Message – larger */}
          <AnimatedSection delay={0.1}>
            <div className="glass-card neon-border p-8 h-full">
              <h3 className="text-xl font-bold text-foreground mb-6">Send Message</h3>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-secondary/50 border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all duration-300 focus:shadow-[0_0_15px_hsl(217_100%_64%/0.1)]"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-secondary/50 border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all duration-300 focus:shadow-[0_0_15px_hsl(217_100%_64%/0.1)]"
                  />
                </div>
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-secondary/50 border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all duration-300 resize-none focus:shadow-[0_0_15px_hsl(217_100%_64%/0.1)]"
                />
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground py-3 font-semibold shadow-[0_0_20px_hsl(217_100%_64%/0.2)] hover:shadow-[0_0_30px_hsl(217_100%_64%/0.35)] transition-all duration-300"
                    onClick={handleSendViaGmail}
                  >
                    <Send className="w-4 h-4 mr-2" /> Send via Gmail
                  </Button>
                </motion.div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Info – right */}
          <AnimatedSection delay={0.2}>
            <div className="glass-card neon-border p-8 h-full flex flex-col">
              <h3 className="text-xl font-bold text-foreground mb-6">Contact Info</h3>
              <div className="space-y-4 flex-1">
                {contacts.map((c, i) => (
                  <motion.a
                    key={i}
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center justify-between glass-card p-4 group hover:border-primary/30 transition-all duration-300"
                    whileHover={{ x: 4, scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 border border-primary/20 group-hover:shadow-[0_0_15px_hsl(217_100%_64%/0.15)]">
                        <c.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{c.label}</p>
                        <p className="text-sm font-semibold text-foreground">{c.value}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  </motion.a>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={handleCopyEmail}
                  className="rounded-xl border-primary/30 hover:border-primary hover:bg-primary/10 text-foreground"
                >
                  {copied ? (
                    <><Check className="w-4 h-4 mr-2 text-primary" /> Copied!</>
                  ) : (
                    <><Copy className="w-4 h-4 mr-2 text-primary" /> Copy Email</>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleDownloadVCard}
                  className="rounded-xl border-primary/30 hover:border-primary hover:bg-primary/10 text-foreground"
                >
                  <Download className="w-4 h-4 mr-2 text-primary" /> Save vCard
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-border/20">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm">Udaipur, Rajasthan, India</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-border/20 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Code2 className="w-4 h-4 text-primary" />
          <span>© 2026 Harsh Trivedi. Built with React, TypeScript &amp; Tailwind CSS.</span>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
