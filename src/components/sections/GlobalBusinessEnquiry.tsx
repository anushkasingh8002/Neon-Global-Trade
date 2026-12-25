
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Globe2,
  Ship,
  Plane,
  Truck,
  PackageCheck,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Send,
  FileText,
} from "lucide-react";

const enquiryTypes = [
  "Import Enquiry",
  "Export Enquiry",
  "Procurement Requirement",
  "Business Partnership",
  "Logistics & Shipping",
  "Other Business Enquiry",
];

const inputClass =
  "w-full rounded-xl border border-[#e6e3df] bg-[#fafafa] px-4 py-4 text-sm text-[#172536] outline-none transition placeholder:text-slate-400 focus:border-[#f47b20] focus:bg-white focus:ring-4 focus:ring-orange-100";

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#435367]";

export default function GlobalBusinessEnquiry() {
  const [enquiryType, setEnquiryType] = useState("Import Enquiry");
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handleHeroEnquiry = (event: Event) => {
      const customEvent = event as CustomEvent<{
        email: string;
        requirement: string;
        transport: string;
      }>;

      const form = formRef.current;
      if (!form) return;

      const data = customEvent.detail;

      const emailField = form.elements.namedItem(
        "email"
      ) as HTMLInputElement;

      const productField = form.elements.namedItem(
        "product"
      ) as HTMLInputElement;

      const messageField = form.elements.namedItem(
        "message"
      ) as HTMLTextAreaElement;

      const typeField = form.elements.namedItem(
        "enquiryType"
      ) as HTMLSelectElement;

      emailField.value = data.email;
      productField.value = data.requirement;
      messageField.value = `Preferred Transportation: ${data.transport}\n\n${data.requirement}`;

      typeField.value = "Import Enquiry";
      setEnquiryType("Import Enquiry");

      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    window.addEventListener("neon:hero-enquiry", handleHeroEnquiry);

    return () => {
      window.removeEventListener("neon:hero-enquiry", handleHeroEnquiry);
    };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#fff8f0] py-24 text-[#172536] md:py-32"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#f47b20]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-40 h-[450px] w-[450px] rounded-full bg-[#ed791f]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-[#e8751a]">
              <span className="h-[2px] w-9 bg-[#f47b20]" />
              Let's Do Business
            </div>

            <h2 className="text-4xl font-bold leading-[1.12] tracking-tight md:text-6xl">
              Ready to Start Your
              <br />
              <span className="text-[#ed791f]">Global Trade Journey?</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 md:text-lg">
            Tell us what your business needs. Whether you're sourcing products,
            exploring export opportunities or looking for logistics
            coordination, let's start with a conversation.
          </p>
        </motion.div>

        {/* Main enquiry layout */}
        <div className="grid overflow-hidden rounded-[30px] bg-white shadow-[0_25px_90px_rgba(23,37,54,0.09)] lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left information panel */}
          <div className="relative overflow-hidden bg-[#14263b] p-8 text-white md:p-12 lg:p-14">
            <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-[45px] border-white/[0.04]" />
            <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#f47b20]/10 blur-3xl" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/80">
                <Globe2 size={15} className="text-[#ff9847]" />
                NEON Global Trade
              </div>

              <h3 className="mt-10 text-3xl font-bold leading-tight md:text-4xl">
                Every Great Trade
                <br />
                <span className="text-[#ff913f]">Starts Somewhere.</span>
              </h3>

              <p className="mt-6 text-sm leading-8 text-white/65">
                Share your requirements with us and explore a coordinated
                approach to international sourcing, procurement and logistics.
              </p>

              {/* Transport visual */}
              <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=85"
                  alt="Cargo ship at an international shipping port"
                  className="h-52 w-full object-cover opacity-65 transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101f32] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff9847]">
                    International Trade
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    Connecting Business Opportunities
                  </p>
                </div>
              </div>

              {/* Transport modes */}
              <div className="mt-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">
                  Multi-modal coordination
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { icon: Ship, label: "Sea Freight" },
                    { icon: Plane, label: "Air Freight" },
                    { icon: Truck, label: "Land Transport" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-2 py-4 text-center transition hover:border-[#f47b20]/60 hover:bg-white/10"
                      >
                        <Icon size={24} className="text-[#ff913f]" />
                        <span className="text-[11px] font-semibold text-white/75">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-12 border-t border-white/15 pt-7">
                <div className="flex items-center gap-3 text-sm text-white/65">
                  <PackageCheck size={19} className="text-[#ff913f]" />
                  Sourcing and procurement coordination
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm text-white/65">
                  <FileText size={19} className="text-[#ff913f]" />
                  Trade documentation support
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm text-white/65">
                  <Globe2 size={19} className="text-[#ff913f]" />
                  International logistics coordination
                </div>
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div className="p-7 md:p-12 lg:p-14">
            <div className="mb-9 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8751a]">
                  Business Enquiry Form
                </p>
                <h3 className="mt-3 text-2xl font-bold md:text-3xl">
                  Tell Us About Your Requirement
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Complete the details below to prepare your business enquiry.
                </p>
              </div>

              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#fff0e2] text-[#e8751a] sm:flex">
                <Send size={25} />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex min-h-[470px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#eaf7ed] text-[#238447]">
                    <CheckCircle2 size={42} />
                  </div>

                  <h4 className="mt-7 text-2xl font-bold">
                    Your Details Are Validated!
                  </h4>

                  <p className="mt-4 max-w-md text-sm leading-7 text-slate-500">
                    The enquiry form is currently in frontend-only mode.
                    Your details have not been sent to NEON yet. Email or
                    backend submission will be connected during the
                    integration phase.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#172b40] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#f47b20]"
                  >
                    Submit Another Enquiry
                    <ArrowRight size={17} />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="enquiry-name">
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass} htmlFor="enquiry-company">
                        Company Name *
                      </label>
                      <input
                        id="enquiry-company"
                        name="company"
                        type="text"
                        required
                        placeholder="Your company"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass} htmlFor="enquiry-email">
                        Business Email *
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        placeholder="name@company.com"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass} htmlFor="enquiry-phone">
                        Phone Number
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 00000 00000"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="enquiry-type">
                      Type of Enquiry *
                    </label>
                    <select
                      id="enquiry-type"
                      name="enquiryType"
                      required
                      value={enquiryType}
                      onChange={(event) => setEnquiryType(event.target.value)}
                      className={inputClass}
                    >
                      {enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="enquiry-product">
                      Product / Requirement *
                    </label>
                    <input
                      id="enquiry-product"
                      name="product"
                      type="text"
                      required
                      placeholder="e.g. Agricultural products, machinery..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="enquiry-message">
                      Tell Us More About Your Requirement *
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      required
                      minLength={10}
                      rows={5}
                      placeholder="Share product specifications, quantity, destination country or other relevant details..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div className="flex items-start gap-3 rounded-xl bg-[#fff8f0] p-4">
                    <ShieldCheck
                      size={20}
                      className="mt-0.5 shrink-0 text-[#e8751a]"
                    />
                    <p className="text-xs leading-6 text-slate-500">
                      Please provide accurate business details. Your
                      information is intended for enquiry coordination.
                      Submission connectivity will be added in the final
                      integration phase.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#f47b20] px-7 py-5 font-bold text-white shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-1 hover:bg-[#df6812] hover:shadow-xl"
                  >
                    Validate Business Enquiry
                    <ArrowRight
                      size={20}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-center text-xs text-slate-400">
                    Required fields are marked with *
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Contact information strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Mail,
              title: "Email Communication",
              detail: "Business enquiry channel",
            },
            {
              icon: Phone,
              title: "Direct Discussion",
              detail: "Discuss your requirements",
            },
            {
              icon: MapPin,
              title: "Global Business",
              detail: "International trade focus",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="flex items-center gap-4 rounded-2xl border border-[#eee1d4] bg-white p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff0e2] text-[#e8751a]">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
