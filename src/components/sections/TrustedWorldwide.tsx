
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Globe2,
  MessageCircle,
  Handshake,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Quote,
  Network,
  PackageCheck,
} from "lucide-react";

const trustPillars = [
  {
    number: "01",
    title: "Communication",
    subtitle: "Every detail matters.",
    description:
      "Clear and timely communication helps buyers and suppliers understand requirements, expectations and the next steps in a trade transaction.",
    icon: MessageCircle,
    points: [
      "Clear business requirements",
      "Coordinated enquiry discussions",
      "Consistent information sharing",
    ],
  },
  {
    number: "02",
    title: "Coordination",
    subtitle: "Connected at every stage.",
    description:
      "Organised coordination connects sourcing, procurement, documentation and logistics activities into a more structured trade journey.",
    icon: Network,
    points: [
      "Supplier and buyer coordination",
      "Organised procurement activities",
      "Shipment coordination support",
    ],
  },
  {
    number: "03",
    title: "Quality Focus",
    subtitle: "Attention beyond the order.",
    description:
      "Product requirements, specifications, packaging expectations and shipment readiness deserve careful attention throughout the process.",
    icon: ShieldCheck,
    points: [
      "Product specification checks",
      "Quality-focused coordination",
      "Documentation awareness",
    ],
  },
  {
    number: "04",
    title: "Partnership",
    subtitle: "Business built on understanding.",
    description:
      "Long-term business relationships begin with understanding the needs of buyers, suppliers and their individual markets.",
    icon: Handshake,
    points: [
      "Understanding business goals",
      "Professional relationship building",
      "International trade opportunities",
    ],
  },
];

const globalRegions = [
  { label: "ASIA", position: "left-[67%] top-[39%]" },
  { label: "EUROPE", position: "left-[48%] top-[28%]" },
  { label: "AFRICA", position: "left-[50%] top-[56%]" },
  { label: "AMERICAS", position: "left-[22%] top-[39%]" },
];

export default function TrustedWorldwide() {
  const [active, setActive] = useState(0);
  const selected = trustPillars[active];
  const ActiveIcon = selected.icon;

  return (
    <section
      id="trusted-worldwide"
      className="relative overflow-hidden bg-[#fff8f0] py-24 text-[#172536] md:py-32"
    >
      {/* Section heading */}
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.23em] text-[#e8751a]">
              <span className="h-[2px] w-9 bg-[#f47b20]" />
              Relationships Without Borders
            </div>

            <h2 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight md:text-6xl">
              Trusted Trade
              <br />
              Starts With
              <span className="text-[#ed791f]"> Strong Connections.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 md:text-lg">
            Global trade is built on more than transactions. It takes
            communication, coordination and a shared understanding of business
            requirements to create meaningful partnerships.
          </p>
        </motion.div>

        {/* Global network visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-16 min-h-[460px] overflow-hidden rounded-[30px] bg-[#10243a] md:min-h-[540px]"
        >
          <img
            src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2000&q=90"
            alt="International cargo ship and global shipping containers"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#10243a] via-[#10243a]/90 to-[#10243a]/40" />

          <div className="relative grid min-h-[460px] items-center gap-10 px-7 py-12 md:min-h-[540px] md:grid-cols-2 md:px-14 md:py-16">
            <div className="max-w-xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                <Globe2 size={15} className="text-[#ff9a4a]" />
                A Connected Trade Ecosystem
              </div>

              <h3 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                Different Markets.
                <br />
                <span className="text-[#ff913f]">One Connected Vision.</span>
              </h3>

              <p className="mt-6 max-w-md text-base leading-8 text-white/75">
                NEON focuses on connecting business requirements with
                coordinated sourcing, procurement and international logistics
                support.
              </p>

              <a
                href="#contact"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#f47b20] px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#172536]"
              >
                Connect With NEON
                <ArrowUpRight size={19} />
              </a>
            </div>

            {/* Abstract global connection visual */}
            <div className="relative mx-auto flex aspect-square w-full max-w-[430px] items-center justify-center">
              <div className="absolute inset-[7%] rounded-full border border-white/15" />
              <div className="absolute inset-[18%] rounded-full border border-dashed border-[#ff913f]/50" />
              <div className="absolute inset-[30%] rounded-full border border-white/15" />

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[12%] rounded-full border border-transparent border-t-[#ff913f]/80"
              />

              <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[#ff913f]/50 bg-[#f47b20] shadow-[0_0_65px_rgba(244,123,32,0.35)]">
                <Globe2 size={48} className="text-white" strokeWidth={1.4} />
              </div>

              {globalRegions.map((region, index) => (
                <motion.div
                  key={region.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3 }}
                  className={`absolute ${region.position} z-20`}
                >
                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-[#172b40]/90 px-3 py-2 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#ff913f] shadow-[0_0_10px_#ff913f]" />
                    <span className="text-[10px] font-bold tracking-wider text-white md:text-xs">
                      {region.label}
                    </span>
                  </div>
                </motion.div>
              ))}

              <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
                Global Business Connections
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interactive relationship pillars */}
        <div className="mt-24">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e8751a]">
                The foundation of trust
              </p>
              <h3 className="mt-4 text-3xl font-bold md:text-5xl">
                What Strong Partnerships Need.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500">
              Explore the principles that guide a professional and
              relationship-focused trade experience.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Selector */}
            <div className="space-y-3">
              {trustPillars.map((item, index) => {
                const Icon = item.icon;
                const isActive = active === index;

                return (
                  <button
                    key={item.number}
                    onClick={() => setActive(index)}
                    className={`group flex w-full items-center gap-5 rounded-2xl border p-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#f47b20] bg-[#f47b20] text-white shadow-lg shadow-orange-200"
                        : "border-[#eadfd3] bg-white text-[#172536] hover:border-[#f47b20]/60 hover:shadow-md"
                    }`}
                  >
                    <span
                      className={`text-xs font-bold ${
                        isActive ? "text-white/70" : "text-[#e8751a]"
                      }`}
                    >
                      {item.number}
                    </span>

                    <Icon
                      size={23}
                      className={
                        isActive
                          ? "text-white"
                          : "text-[#e8751a] transition-transform group-hover:scale-110"
                      }
                    />

                    <span className="flex-1">
                      <span className="block text-base font-bold">
                        {item.title}
                      </span>
                      <span
                        className={`mt-1 block text-xs ${
                          isActive ? "text-white/75" : "text-slate-500"
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </span>

                    <ArrowRight
                      size={19}
                      className={`transition-transform ${
                        isActive
                          ? "translate-x-1"
                          : "text-slate-400 group-hover:translate-x-1"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div className="relative min-h-[400px] overflow-hidden rounded-[28px] bg-[#14263b] p-8 text-white md:p-11">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
              <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#f47b20]/10 blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="relative z-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff9a4a]">
                      {selected.number} / Our Principles
                    </span>
                    <ActiveIcon size={32} className="text-[#ff9a4a]" />
                  </div>

                  <h4 className="mt-12 text-3xl font-bold md:text-4xl">
                    {selected.title}
                  </h4>

                  <p className="mt-5 max-w-lg text-base leading-8 text-white/70">
                    {selected.description}
                  </p>

                  <div className="mt-9 space-y-4 border-t border-white/15 pt-7">
                    {selected.points.map((point) => (
                      <div key={point} className="flex items-center gap-3">
                        <CheckCircle2
                          size={19}
                          className="shrink-0 text-[#ff913f]"
                        />
                        <span className="text-sm text-white/85">{point}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 mt-9 flex gap-2">
                {trustPillars.map((item, index) => (
                  <button
                    key={item.number}
                    onClick={() => setActive(index)}
                    aria-label={`Show ${item.title}`}
                    className={`h-1.5 rounded-full transition-all ${
                      active === index
                        ? "w-12 bg-[#ff913f]"
                        : "w-5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Transparent feedback statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 overflow-hidden rounded-[28px] border border-[#eadfd3] bg-white p-8 md:p-12"
        >
          <div className="grid gap-8 md:grid-cols-[auto_1fr_auto] md:items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff0e2] text-[#e8751a]">
              <Quote size={32} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8751a]">
                Business Partner Feedback
              </p>
              <h3 className="mt-3 text-2xl font-bold md:text-3xl">
                Real Experiences. Genuine Relationships.
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
                We believe business feedback should be authentic and
                verifiable. NEON will feature partner experiences only with
                genuine feedback and permission to publish.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-[#fff8f0] px-5 py-4">
              <PackageCheck className="text-[#e8751a]" size={25} />
              <div>
                <p className="text-sm font-bold text-[#172536]">
                  Authenticity First
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Verified feedback only
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[#e8dcd0] pt-10 md:flex-row md:items-center">
          <div>
            <h3 className="text-2xl font-bold md:text-3xl">
              Looking for a Global Trade Partner?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-500">
              Let's understand your requirements and explore the next step.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-[#172b40] px-7 py-4 font-semibold text-white transition hover:bg-[#f47b20]"
          >
            Discuss Your Requirements
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
