
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Globe2,
  SearchCheck,
  Calculator,
  FileCheck2,
  Ship,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Plane,
  Anchor,
  PackageCheck,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const complianceItems = [
  {
    number: "01",
    title: "Customs Clearance Coordination",
    short: "Coordinated clearance processes for international shipments.",
    detail:
      "Support with customs-related coordination, shipment documentation and communication across the clearance process.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Import & Export Regulations",
    short: "Understanding applicable international trade requirements.",
    detail:
      "Guidance on relevant import and export regulations, destination-specific requirements and trade procedures.",
    icon: Globe2,
  },
  {
    number: "03",
    title: "HS Code Classification Support",
    short: "Product classification support for international trade.",
    detail:
      "Assistance in identifying appropriate Harmonized System classification references for products.",
    icon: SearchCheck,
  },
  {
    number: "04",
    title: "Duties & Tax Information",
    short: "Awareness of applicable duties, taxes and charges.",
    detail:
      "Information support for understanding customs duties, import taxes and other applicable charges.",
    icon: Calculator,
  },
  {
    number: "05",
    title: "Trade Compliance Documentation",
    short: "Organised documentation for import and export activities.",
    detail:
      "Coordination of relevant trade documents and compliance records required for international shipments.",
    icon: FileCheck2,
  },
];

const processSteps = [
  { title: "Product Classification", icon: PackageCheck },
  { title: "Document Verification", icon: FileCheck2 },
  { title: "Customs Coordination", icon: ShieldCheck },
  { title: "Shipment Clearance", icon: Ship },
];

const imageCards = [
  {
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1000&q=85",
    title: "Port Operations",
    subtitle: "Coordinated cargo movement",
    className: "md:col-span-2",
  },
  {
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85",
    title: "Cargo Handling",
    subtitle: "Organised shipment processes",
    className: "",
  },
  {
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=85",
    title: "Global Distribution",
    subtitle: "Connecting international markets",
    className: "",
  },
];

export default function CustomsCompliance() {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <section
      id="customs-compliance"
      className="relative overflow-hidden bg-white text-[#172536]"
    >
      {/* VIDEO HERO */}
      <div className="relative flex min-h-[620px] items-center overflow-hidden bg-[#102238] md:min-h-[700px]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1800&q=85"
        >
          <source src="/videos/customs-port.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-[#101f32]/95 via-[#101f32]/75 to-[#101f32]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101f32]/70 via-transparent to-[#101f32]/20" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
              NEON Global Trade · Customs & Compliance
            </div>

            <h2 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white md:text-7xl">
              Trade Beyond
              <span className="block text-[#ff963e]">Borders.</span>
              Move With
              <span className="block">Confidence.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Supporting international trade through customs coordination,
              regulatory guidance and organised compliance documentation.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#customs-services"
                className="group inline-flex items-center gap-3 rounded-full bg-[#ed7d24] px-7 py-4 text-sm font-bold text-white transition-all hover:bg-[#d96813] hover:shadow-xl hover:shadow-orange-900/30"
              >
                Explore Our Support
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#customs-process"
                className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                View Process
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* Floating Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid max-w-3xl grid-cols-3 gap-3"
          >
            {[
              { icon: Ship, label: "Sea Trade" },
              { icon: Plane, label: "Air Cargo" },
              { icon: Anchor, label: "Port Operations" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center text-white backdrop-blur-lg transition-all hover:-translate-y-1 hover:bg-white/20"
                >
                  <Icon className="mx-auto mb-2 text-[#ff963e]" size={23} />
                  <span className="text-xs font-semibold md:text-sm">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-white/10">
          <motion.div
            className="h-full bg-[#ed7d24]"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2.2 }}
          />
        </div>
      </div>

      {/* INTRODUCTION */}
      <div className="relative overflow-hidden bg-[#fff8f1] px-6 py-24 md:px-12 md:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-orange-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
              International Trade Essentials
            </p>

            <h3 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Every shipment has a
              <span className="text-orange-600"> compliance journey.</span>
            </h3>

            <p className="mt-6 text-base leading-8 text-slate-600">
              International shipments involve multiple regulatory and
              documentation requirements. NEON helps coordinate important
              activities so businesses can navigate cross-border trade with
              greater clarity.
            </p>

            <div className="mt-8 flex items-center gap-4 border-l-4 border-orange-500 pl-5">
              <ShieldCheck className="shrink-0 text-orange-600" size={31} />
              <p className="text-sm font-semibold leading-6 text-[#172536]">
                Structured coordination. Clear communication. Trade-focused
                support.
              </p>
            </div>
          </motion.div>

          {/* Editorial Image Collage */}
          <div className="grid grid-cols-2 gap-4">
            {imageCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`group relative min-h-[210px] overflow-hidden rounded-3xl shadow-lg md:min-h-[245px] ${card.className}`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101f32]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 text-white">
                  <h4 className="text-lg font-bold">{card.title}</h4>
                  <p className="mt-1 text-xs text-white/70">
                    {card.subtitle}
                  </p>
                </div>
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors group-hover:bg-orange-500">
                  <ArrowUpRight size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* COMPLIANCE SERVICES */}
      <div
        id="customs-services"
        className="px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 flex flex-wrap items-end justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
                What We Coordinate
              </p>
              <h3 className="text-4xl font-extrabold leading-tight md:text-5xl">
                Customs support,
                <span className="text-orange-600"> made clearer.</span>
              </h3>
              <p className="mt-5 max-w-xl leading-7 text-slate-500">
                Explore the key areas of customs and trade compliance
                coordination supported by NEON.
              </p>
            </div>

            <div className="hidden items-center gap-3 rounded-full border border-orange-100 bg-orange-50 px-5 py-3 text-sm font-semibold text-orange-700 md:flex">
              <Globe2 size={19} />
              Global Trade Support
            </div>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Active Service Visual */}
            <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-[#172536] p-8 text-white md:p-10">
              <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />
              <div className="absolute -right-2 -top-2 h-36 w-36 rounded-full border border-white/10" />
              <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="relative flex h-full min-h-[350px] flex-col justify-between"
                >
                  <div>
                    <span className="text-sm font-bold tracking-[0.2em] text-orange-400">
                      SERVICE {complianceItems[activeItem].number}
                    </span>

                    <div className="mb-8 mt-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-500 text-white shadow-xl shadow-orange-950/30">
                      {(() => {
                        const Icon = complianceItems[activeItem].icon;
                        return <Icon size={38} />;
                      })()}
                    </div>

                    <h4 className="max-w-sm text-3xl font-extrabold leading-tight">
                      {complianceItems[activeItem].title}
                    </h4>

                    <p className="mt-5 max-w-sm leading-7 text-white/65">
                      {complianceItems[activeItem].detail}
                    </p>
                  </div>

                  <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                      NEON Trade Desk
                    </span>
                    <span className="text-sm font-bold text-orange-400">
                      {String(activeItem + 1).padStart(2, "0")} / 05
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Service List */}
            <div className="space-y-3">
              {complianceItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeItem === index;

                return (
                  <motion.button
                    key={item.number}
                    type="button"
                    onClick={() => setActiveItem(index)}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className={`group w-full rounded-2xl border p-5 text-left transition-all duration-300 md:p-6 ${
                      isActive
                        ? "border-orange-300 bg-orange-50 shadow-lg shadow-orange-100"
                        : "border-slate-100 bg-white hover:border-orange-200 hover:bg-orange-50/50"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all ${
                          isActive
                            ? "bg-orange-500 text-white"
                            : "bg-orange-50 text-orange-600 group-hover:bg-orange-500 group-hover:text-white"
                        }`}
                      >
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-1 text-xs font-bold tracking-wider text-orange-500">
                          {item.number}
                        </div>
                        <h4 className="font-bold text-[#172536] md:text-lg">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {item.short}
                        </p>
                      </div>

                      <ChevronDown
                        size={20}
                        className={`shrink-0 transition-transform ${
                          isActive
                            ? "rotate-180 text-orange-600"
                            : "text-slate-400"
                        }`}
                      />
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-16 mt-4 border-t border-orange-200/70 pt-4 text-sm leading-7 text-slate-600">
                            {item.detail}
                            <div className="mt-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                              <CheckCircle2 size={15} />
                              Explore this support area
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* PROCESS TIMELINE */}
      <div
        id="customs-process"
        className="relative overflow-hidden bg-[#fff5eb] px-6 py-24 md:px-12 md:py-28"
      >
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
              The Coordination Journey
            </p>
            <h3 className="text-4xl font-extrabold md:text-5xl">
              Four stages.
              <span className="text-orange-600"> One connected process.</span>
            </h3>
            <p className="mt-5 leading-7 text-slate-600">
              A structured view of the activities involved in customs and
              shipment clearance coordination.
            </p>
          </div>

          <div className="relative grid gap-8 md:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-10 hidden h-[2px] bg-orange-200 md:block" />

            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative z-10 text-center"
                >
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[#fff5eb] bg-[#172536] text-orange-400 shadow-lg shadow-orange-900/10 transition-all duration-300 hover:-translate-y-2 hover:bg-orange-500 hover:text-white">
                    <Icon size={30} />
                  </div>

                  <div className="mx-auto mt-5 flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-xs font-extrabold text-white">
                    0{index + 1}
                  </div>

                  <h4 className="mx-auto mt-4 max-w-[190px] text-lg font-bold text-[#172536]">
                    {step.title}
                  </h4>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#172536] p-8 text-white md:flex-row md:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
                International Trade Coordination
              </p>
              <h4 className="mt-3 text-2xl font-extrabold md:text-3xl">
                Clarity at every stage of trade.
              </h4>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">
                Requirements depend on product classification, shipment
                details and destination-country regulations.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-orange-600"
            >
              Discuss Your Requirement
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
