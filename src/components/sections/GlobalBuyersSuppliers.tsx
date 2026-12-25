
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe2,
  Building2,
  Factory,
  Handshake,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Ship,
  Package,
  Network,
  MessageSquareText,
  BriefcaseBusiness,
} from "lucide-react";

const networkTypes = [
  {
    id: "buyers",
    number: "01",
    title: "International Buyer Network",
    subtitle: "Connect with global sourcing opportunities",
    description:
      "Explore international trade requirements and buyer enquiries across product categories. NEON supports structured communication to help align purchasing needs with relevant business opportunities.",
    points: [
      "International buyer enquiries",
      "Product and quantity requirements",
      "Destination and delivery discussions",
    ],
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=90",
    tag: "GLOBAL BUYERS",
  },
  {
    id: "suppliers",
    number: "02",
    title: "Global Supplier Network",
    subtitle: "Explore sourcing and supplier connections",
    description:
      "Coordinate supplier identification and sourcing discussions across relevant product categories, with attention to specifications, commercial requirements and business communication.",
    points: [
      "Supplier identification",
      "Product sourcing discussions",
      "Commercial requirement coordination",
    ],
    icon: Factory,
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1400&q=90",
    tag: "GLOBAL SUPPLIERS",
  },
  {
    id: "partnerships",
    number: "03",
    title: "Business Partnership Opportunities",
    subtitle: "Build meaningful trade relationships",
    description:
      "Explore opportunities for business collaboration, procurement support and international trade partnerships through clear communication and coordinated requirements.",
    points: [
      "Business collaboration enquiries",
      "Import and export partnerships",
      "Long-term sourcing discussions",
    ],
    icon: Handshake,
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=90",
    tag: "BUSINESS PARTNERSHIPS",
  },
];

export default function GlobalBuyersSuppliers() {
  const [activeNetwork, setActiveNetwork] = useState("buyers");

  const current =
    networkTypes.find((item) => item.id === activeNetwork) ?? networkTypes[0];

  const ActiveIcon = current.icon;

  return (
    <section
      id="global-network"
      className="relative overflow-hidden bg-white py-24 text-[#172536] md:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-32 h-96 w-96 rounded-full bg-orange-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold tracking-[0.18em] text-orange-600">
              <Globe2 size={15} />
              GLOBAL BUSINESS NETWORK
            </div>

            <h2 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Bringing Buyers
              <span className="block text-orange-500">
                & Suppliers Together.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 md:text-lg">
            International trade starts with the right connections. Discover
            how NEON supports buyer enquiries, supplier coordination and
            business partnership opportunities.
          </p>
        </motion.div>

        {/* Network visual */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-8 overflow-hidden rounded-[30px] bg-[#14263b]"
        >
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            {/* Image side */}
            <div className="relative min-h-[340px] overflow-hidden lg:min-h-[440px]">
              <img
                src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1600&q=90"
                alt="International shipping containers at a commercial port"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#101d2c]/80 via-[#101d2c]/30 to-transparent" />

              <div className="absolute left-7 top-7 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-white backdrop-blur-md">
                CONNECTING TRADE ROUTES
              </div>

              <div className="absolute bottom-8 left-7 right-7">
                <div className="flex items-center gap-3 text-orange-300">
                  <Network size={21} />
                  <span className="text-xs font-bold tracking-[0.2em]">
                    ONE CONNECTED NETWORK
                  </span>
                </div>
                <h3 className="mt-4 max-w-lg text-3xl font-black leading-tight text-white md:text-4xl">
                  Better Connections.
                  <span className="block text-orange-300">
                    Smarter Trade.
                  </span>
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
                  Supporting business communication across international
                  sourcing and trade requirements.
                </p>
              </div>
            </div>

            {/* Network info */}
            <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
              <p className="text-xs font-bold tracking-[0.2em] text-orange-300">
                THE NEON APPROACH
              </p>
              <h3 className="mt-4 text-3xl font-black leading-tight">
                Trade is built on
                <span className="block text-orange-300">
                  trusted connections.
                </span>
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/65">
                From identifying relevant business requirements to
                coordinating supplier and buyer communication, our approach
                focuses on making trade discussions more structured.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  {
                    icon: Globe2,
                    title: "International Reach",
                    detail: "Global sourcing and trade discussions",
                  },
                  {
                    icon: Handshake,
                    title: "Business Coordination",
                    detail: "Buyer and supplier communication",
                  },
                  {
                    icon: Ship,
                    title: "Trade Connectivity",
                    detail: "Procurement and logistics coordination",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                        <Icon size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-white/50">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interactive network selector */}
        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-3">
            <p className="mb-5 text-xs font-black tracking-[0.2em] text-orange-500">
              EXPLORE OUR NETWORK
            </p>

            {networkTypes.map((item) => {
              const Icon = item.icon;
              const isActive = activeNetwork === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNetwork(item.id)}
                  aria-pressed={isActive}
                  className={`group flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isActive
                      ? "border-orange-200 bg-[#fff5eb] shadow-md"
                      : "border-slate-100 bg-white hover:border-orange-200 hover:bg-orange-50/50"
                  }`}
                >
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "bg-slate-100 text-slate-500 group-hover:text-orange-500"
                    }`}
                  >
                    <Icon size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-black tracking-widest text-orange-500">
                      {item.number}
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-[#172536]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {item.subtitle}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className={`shrink-0 ${
                      isActive
                        ? "text-orange-500"
                        : "text-slate-300 group-hover:text-orange-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Selected network detail */}
          <div className="relative min-h-[460px] overflow-hidden rounded-[28px] bg-[#14263b]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.55 }}
                className="absolute inset-0 h-full w-full object-cover opacity-25"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-br from-[#14263b]/95 via-[#14263b]/90 to-[#14263b]/70" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="relative flex min-h-[460px] flex-col justify-between p-7 sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full border border-orange-300/30 bg-orange-400/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-orange-300">
                      {current.tag}
                    </span>
                    <ActiveIcon className="text-orange-300" size={27} />
                  </div>

                  <h3 className="mt-9 max-w-lg text-3xl font-black leading-tight text-white md:text-4xl">
                    {current.title}
                  </h3>

                  <p className="mt-5 max-w-xl text-sm leading-8 text-white/65">
                    {current.description}
                  </p>

                  <div className="mt-8 space-y-4">
                    {current.points.map((point) => (
                      <div key={point} className="flex items-center gap-3">
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-orange-300"
                        />
                        <p className="text-sm font-medium text-white/85">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#contact"
                  className="mt-9 inline-flex w-fit items-center gap-3 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-orange-600"
                >
                  Send an Enquiry
                  <ArrowUpRight size={18} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Partnership CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 overflow-hidden rounded-[28px] border border-orange-100 bg-[#fff5eb] p-8 md:p-10"
        >
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-orange-600">
                <BriefcaseBusiness size={20} />
                <p className="text-xs font-black tracking-[0.2em]">
                  PARTNER WITH NEON
                </p>
              </div>

              <h3 className="mt-4 text-2xl font-black leading-tight text-[#172536] md:text-3xl">
                Looking to build a global trade connection?
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Share your business profile, product requirements or
                partnership enquiry with our team.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#14263b] px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Become a Business Partner
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>

        {/* Enquiry links */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a
            href="#contact"
            className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-6 transition hover:border-orange-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <MessageSquareText size={22} />
              </div>
              <div>
                <p className="font-extrabold text-[#172536]">
                  Buyer Enquiry
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Share your purchasing requirements
                </p>
              </div>
            </div>
            <ArrowUpRight className="text-orange-500" size={20} />
          </a>

          <a
            href="#contact"
            className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-6 transition hover:border-orange-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <Package size={22} />
              </div>
              <div>
                <p className="font-extrabold text-[#172536]">
                  Supplier Enquiry
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Introduce your products and business
                </p>
              </div>
            </div>
            <ArrowUpRight className="text-orange-500" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
