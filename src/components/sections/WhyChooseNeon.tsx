
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Globe2,
  ShieldCheck,
  MessageCircle,
  Users,
  Network,
  BadgeCheck,
  MoveUpRight,
} from "lucide-react";

const advantages = [
  {
    number: "01",
    title: "Professional Business Approach",
    description:
      "Every trade requirement is handled with structured planning, clear coordination and a professional approach.",
    icon: BadgeCheck,
    tag: "Business Excellence",
  },
  {
    number: "02",
    title: "Global Trade Connectivity",
    description:
      "Connect with international sourcing and trade opportunities through coordinated global business networks.",
    icon: Globe2,
    tag: "Worldwide Reach",
  },
  {
    number: "03",
    title: "Quality-focused Operations",
    description:
      "Product specifications, supplier coordination and shipment readiness remain central to our operations.",
    icon: ShieldCheck,
    tag: "Quality First",
  },
  {
    number: "04",
    title: "Transparent Communication",
    description:
      "Clear updates and open communication help businesses stay informed throughout the trade process.",
    icon: MessageCircle,
    tag: "Clear Coordination",
  },
  {
    number: "05",
    title: "Customer-oriented Solutions",
    description:
      "We shape sourcing and logistics coordination around individual product requirements and business goals.",
    icon: Users,
    tag: "Client Focus",
  },
  {
    number: "06",
    title: "Reliable Business Coordination",
    description:
      "From supplier communication to shipment coordination, every stage follows an organised workflow.",
    icon: Network,
    tag: "Connected Operations",
  },
];

export default function WhyChooseNeon() {
  const [active, setActive] = useState(0);
  const ActiveIcon = advantages[active].icon;

  return (
    <section
      id="why-neon"
      className="relative overflow-hidden bg-[#fff8f0] text-[#172536]"
    >
      {/* Cinematic video introduction */}
      <div className="relative min-h-[680px] overflow-hidden bg-[#101f32] md:min-h-[760px]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/neon-why-neon.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-[#101f32]/95 via-[#101f32]/65 to-[#101f32]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101f32]/75 via-transparent to-[#101f32]/20" />

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl flex-col justify-center px-6 py-24 md:min-h-[760px] md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#f47b20]" />
              THE NEON ADVANTAGE
            </div>

            <h2 className="text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-7xl lg:text-8xl">
              Trade Beyond
              <br />
              <span className="text-[#ff8a32]">Borders.</span>
              <br />
              Build Beyond
              <br />
              <span className="text-white">Expectations.</span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/80 md:text-lg">
              International trade needs more than transportation. It needs
              thoughtful sourcing, coordinated operations and business
              relationships built on clarity.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#f47b20] px-7 py-4 font-semibold text-white transition hover:bg-[#df6812]"
              >
                Start a Business Enquiry
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#172536]"
              >
                Explore Our Services
                <MoveUpRight size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute bottom-8 left-6 right-6 grid grid-cols-1 gap-4 border-t border-white/25 pt-6 sm:grid-cols-3 md:left-12 md:right-12"
          >
            {[
              ["GLOBAL", "Trade Connectivity"],
              ["QUALITY", "Focused Operations"],
              ["TRUST", "Transparent Coordination"],
            ].map(([heading, subheading]) => (
              <div key={heading}>
                <p className="text-sm font-bold tracking-[0.2em] text-[#ff913f]">
                  {heading}
                </p>
                <p className="mt-1 text-sm text-white/80">{subheading}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-12 right-8 hidden animate-bounce text-white/70 lg:block">
          <ArrowDown size={25} />
        </div>
      </div>

      {/* Why businesses choose us */}
      <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#e8751a]">
              Why businesses choose NEON
            </p>
            <h3 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              The Difference
              <br />
              Is in the
              <span className="text-[#ed791f]"> Details.</span>
            </h3>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="max-w-2xl text-base leading-8 text-slate-600 md:text-lg"
          >
            Successful global trade depends on the details behind every
            transaction. NEON brings together a structured business approach,
            quality-focused coordination and clear communication.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Interactive feature selector */}
          <div className="rounded-[28px] bg-[#14263b] p-7 text-white shadow-xl md:p-9">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.2em] text-[#ff9a4a]">
                OUR COMMITMENTS
              </span>
              <Globe2 className="text-[#ff9a4a]" size={25} />
            </div>

            <div className="space-y-2">
              {advantages.map((item, index) => {
                const Icon = item.icon;
                const selected = active === index;

                return (
                  <button
                    key={item.number}
                    onClick={() => setActive(index)}
                    className={`group flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all duration-300 ${
                      selected
                        ? "bg-[#f47b20] text-white shadow-lg"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="text-xs font-bold opacity-70">
                      {item.number}
                    </span>
                    <Icon size={20} />
                    <span className="flex-1 text-sm font-semibold md:text-base">
                      {item.title}
                    </span>
                    <ArrowRight
                      size={17}
                      className={`transition-transform ${
                        selected
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                Our approach
              </p>
              <p className="mt-3 text-sm leading-7 text-white/75">
                Professional coordination. Meaningful business relationships.
                A clear focus on every trade requirement.
              </p>
            </div>
          </div>

          {/* Dynamic feature display */}
          <div className="relative flex min-h-[490px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#fff0e2] p-8 md:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-[#f47b20]/10" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#f47b20]/10 blur-2xl" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="relative z-10"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[#ed791f]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#d96b16]">
                    {advantages[active].tag}
                  </span>
                  <span className="text-5xl font-bold text-[#e8751a]/20">
                    {advantages[active].number}
                  </span>
                </div>

                <div className="mt-16 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#f47b20] text-white shadow-xl shadow-orange-200">
                  <ActiveIcon size={38} strokeWidth={1.7} />
                </div>

                <h4 className="mt-9 max-w-xl text-3xl font-bold leading-tight text-[#172536] md:text-5xl">
                  {advantages[active].title}
                </h4>

                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                  {advantages[active].description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 mt-12 flex items-center justify-between border-t border-[#172536]/15 pt-6">
              <span className="text-sm font-semibold text-slate-500">
                Explore our commitments
              </span>
              <div className="flex gap-2">
                {advantages.map((item, index) => (
                  <button
                    key={item.number}
                    onClick={() => setActive(index)}
                    aria-label={`Show ${item.title}`}
                    className={`h-2.5 rounded-full transition-all ${
                      active === index
                        ? "w-9 bg-[#f47b20]"
                        : "w-2.5 bg-[#172536]/20 hover:bg-[#f47b20]/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Closing banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 overflow-hidden rounded-[28px] bg-[#f47b20] px-8 py-10 text-white md:px-12 md:py-14"
        >
          <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />

          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/75">
                Your next trade opportunity starts here
              </p>
              <h3 className="mt-4 max-w-2xl text-3xl font-bold leading-tight md:text-5xl">
                Let's Build Your Global Trade Journey.
              </h3>
            </div>

            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-[#172536] transition hover:bg-[#172536] hover:text-white"
            >
              Talk to NEON
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
