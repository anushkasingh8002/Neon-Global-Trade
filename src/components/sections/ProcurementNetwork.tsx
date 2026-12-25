
import { motion } from "framer-motion";
import {
  BadgeCheck,
  TrendingUp,
  Layers3,
  UsersRound,
  MessageSquareText,
  ArrowUpRight,
  ShieldCheck,
  Globe2,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Verified Supplier Information",
    description:
      "Make informed sourcing decisions with supplier information relevant to your business requirements.",
    icon: BadgeCheck,
  },
  {
    number: "02",
    title: "Competitive Sourcing Opportunities",
    description:
      "Explore sourcing options that help businesses evaluate products, suppliers and pricing.",
    icon: TrendingUp,
  },
  {
    number: "03",
    title: "Multiple Product Categories",
    description:
      "Discover procurement opportunities across a diverse range of international product categories.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Professional Supplier Coordination",
    description:
      "Maintain structured communication and coordination between buyers and suppliers.",
    icon: UsersRound,
  },
  {
    number: "05",
    title: "Transparent Procurement Communication",
    description:
      "Keep procurement discussions clear through consistent information sharing and communication.",
    icon: MessageSquareText,
  },
];

export default function ProcurementNetwork() {
  return (
    <section
      id="procurement-network"
      className="relative overflow-hidden bg-[#f5f6f8] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-100/60 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-neon-orange" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-neon-orange">
              Our Advantage
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-neon-navy md:text-6xl">
            A Stronger Network.
            <span className="block text-neon-orange">
              Smarter Procurement.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Building better global trade connections through informed
            sourcing, coordinated supplier relationships and transparent
            business communication.
          </p>
        </motion.div>

        {/* Main visual and benefits */}
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr]">

          {/* Image feature */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative min-h-[560px] overflow-hidden rounded-[28px] bg-[#14263b]"
          >
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85"
              alt="International warehouse and supply chain operations"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#101e30] via-[#14263b]/45 to-transparent" />

            <div className="absolute left-7 top-7 flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md">
              <Globe2 size={15} className="text-orange-400" />
              Connected Global Trade
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-orange-300">
                Procurement That Connects
              </p>

              <h3 className="max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl">
                From supplier discovery to coordinated purchasing.
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-slate-200">
                A structured approach to bringing buyers, suppliers and
                product requirements together.
              </p>

              {/* Floating information panel */}
              <div className="mt-8 grid grid-cols-3 gap-2 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-xl sm:gap-4 sm:p-5">
                <div>
                  <Globe2 size={20} className="text-orange-400" />
                  <p className="mt-3 text-xs font-semibold text-white sm:text-sm">
                    Global Sourcing
                  </p>
                </div>

                <div className="border-l border-white/20 pl-3 sm:pl-5">
                  <UsersRound size={20} className="text-orange-400" />
                  <p className="mt-3 text-xs font-semibold text-white sm:text-sm">
                    Supplier Network
                  </p>
                </div>

                <div className="border-l border-white/20 pl-3 sm:pl-5">
                  <ShieldCheck size={20} className="text-orange-400" />
                  <p className="mt-3 text-xs font-semibold text-white sm:text-sm">
                    Clear Communication
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Benefits panel */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center rounded-[28px] border border-slate-200 bg-white p-6 sm:p-9"
          >
            <div className="mb-7 flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon-orange">
                  Why Neon
                </p>
                <h3 className="mt-2 text-2xl font-bold text-neon-navy">
                  What Sets Us Apart
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-neon-orange">
                <ShieldCheck size={25} />
              </div>
            </div>

            <div className="space-y-2">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.article
                    key={benefit.number}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                    }}
                    className="group rounded-2xl p-4 transition-all duration-300 hover:bg-orange-50/80 sm:p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-neon-navy transition-all duration-300 group-hover:bg-neon-orange group-hover:text-white">
                        <Icon size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h4 className="text-base font-bold text-neon-navy transition-colors group-hover:text-neon-orange sm:text-lg">
                            {benefit.title}
                          </h4>

                          <span className="text-xs font-bold text-slate-300">
                            {benefit.number}
                          </span>
                        </div>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-5 border-t border-slate-100 pt-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-lg bg-neon-navy px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-neon-orange"
              >
                Connect With Our Team
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex flex-col justify-between gap-5 rounded-2xl bg-[#14263b] p-7 sm:flex-row sm:items-center sm:px-10"
        >
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Let's build better business connections.
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Explore sourcing and procurement opportunities with NEON.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-neon-orange px-6 py-4 text-sm font-bold text-white transition-all hover:bg-neon-orange-dark"
          >
            Start an Enquiry
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
