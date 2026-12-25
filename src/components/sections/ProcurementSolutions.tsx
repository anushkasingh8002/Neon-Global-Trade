
import { motion } from "framer-motion";
import {
  Globe2,
  PackageSearch,
  Users,
  Handshake,
  ClipboardCheck,
  Boxes,
  ArrowUpRight,
  ArrowDownRight,
  Network,
  MoveUpRight,
} from "lucide-react";

const procurementServices = [
  {
    number: "01",
    title: "Global Supplier Sourcing",
    description:
      "Explore sourcing opportunities and connect with suppliers across international markets.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Product Procurement",
    description:
      "Coordinate product procurement according to business requirements and specifications.",
    icon: PackageSearch,
  },
  {
    number: "03",
    title: "Supplier Identification",
    description:
      "Identify potential suppliers based on product needs and sourcing requirements.",
    icon: Users,
  },
  {
    number: "04",
    title: "Price Negotiation Support",
    description:
      "Support price discussions to help businesses evaluate competitive sourcing opportunities.",
    icon: Handshake,
  },
  {
    number: "05",
    title: "Purchase Coordination",
    description:
      "Coordinate purchase-related communication between buyers and suppliers.",
    icon: ClipboardCheck,
  },
  {
    number: "06",
    title: "Bulk Order Procurement",
    description:
      "Support bulk procurement requirements through supplier and purchase coordination.",
    icon: Boxes,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 },
  },
};

export default function ProcurementSolutions() {
  return (
    <section
      id="procurement"
      className="relative overflow-hidden bg-[#f6f7f9] py-24 md:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-orange-100/50 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-100/50 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}
        <div className="mb-16 grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-neon-orange" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-neon-orange">
                Strategic Procurement
              </span>
            </div>

            <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-neon-navy md:text-6xl">
              Connecting Global Markets.
              <span className="block text-neon-orange">
                Simplifying Procurement.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:pb-2"
          >
            <p className="max-w-lg text-base leading-8 text-slate-600">
              A structured approach to global sourcing and purchasing.
              From identifying potential suppliers to coordinating bulk
              orders, explore procurement support aligned with your
              business requirements.
            </p>
          </motion.div>
        </div>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-12">

          {/* Featured panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-3xl bg-[#14263b] p-8 text-white sm:p-10 lg:col-span-4"
          >
            {/* Decorative graphic */}
            <div className="pointer-events-none absolute -right-16 top-16 h-72 w-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 top-28 h-52 w-52 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute right-12 top-40 h-28 w-28 rounded-full border border-neon-orange/40" />

            <div className="relative z-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neon-orange text-white shadow-lg shadow-orange-900/30">
                <Network size={28} />
              </div>

              <p className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
                Global Sourcing Network
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                The right connections
                <span className="text-orange-400"> start here.</span>
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                Bring buyers, suppliers and procurement requirements
                together through coordinated business communication.
              </p>
            </div>

            <div className="relative z-10 mt-12 border-t border-white/15 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-300">
                  Explore procurement services
                </span>
                <ArrowDownRight className="text-orange-400" size={23} />
              </div>
            </div>

            {/* Decorative globe */}
            <Globe2
              className="pointer-events-none absolute -right-5 top-24 text-white/[0.035]"
              size={260}
              strokeWidth={0.7}
            />
          </motion.div>

          {/* Service cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-8"
          >
            {procurementServices.map((service) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.number}
                  variants={cardVariants}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-200 hover:shadow-xl hover:shadow-slate-900/5 sm:p-7"
                >
                  <div className="mb-8 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-neon-orange transition-all duration-300 group-hover:bg-neon-orange group-hover:text-white">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-bold tracking-widest text-slate-300 transition-colors group-hover:text-neon-orange">
                      / {service.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-neon-navy transition-colors group-hover:text-neon-orange">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="h-[3px] w-10 rounded-full bg-neon-orange transition-all duration-300 group-hover:w-20" />
                    <MoveUpRight
                      size={18}
                      className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-neon-orange"
                    />
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-8 flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-neon-orange px-8 py-8 sm:px-10 md:flex-row md:items-center"
        >
          <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border border-white/20" />
          <div className="pointer-events-none absolute -right-2 -top-16 h-48 w-48 rounded-full border border-white/20" />

          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
              Let's work together
            </p>
            <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
              Have a procurement requirement?
            </h3>
            <p className="mt-2 text-sm text-white/85">
              Tell us what your business needs.
            </p>
          </div>

          <a
            href="#contact"
            className="relative z-10 inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-white px-6 py-4 font-bold text-neon-navy transition-all duration-300 hover:-translate-y-1 hover:bg-neon-navy hover:text-white"
          >
            Discuss Your Requirements
            <ArrowUpRight size={19} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
