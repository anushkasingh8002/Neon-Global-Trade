
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Warehouse,
  Boxes,
  PackageCheck,
  Truck,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Container,
} from "lucide-react";

const operations = [
  {
    number: "01",
    title: "Warehouse Coordination",
    short: "Organised storage operations",
    description:
      "Coordinate suitable warehousing arrangements to support cargo storage, handling requirements and planned movement across the supply chain.",
    outcome: "Coordinated warehouse arrangements.",
    icon: Warehouse,
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=90",
    tag: "WAREHOUSE OPERATIONS",
  },
  {
    number: "02",
    title: "Inventory Handling",
    short: "Structured inventory management",
    description:
      "Support inventory handling through organised stock identification, movement coordination and communication around product availability.",
    outcome: "Better organised inventory handling.",
    icon: ClipboardList,
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=90",
    tag: "INVENTORY CONTROL",
  },
  {
    number: "03",
    title: "Cargo Storage",
    short: "Planned cargo storage solutions",
    description:
      "Coordinate cargo storage according to product characteristics, handling needs and relevant storage arrangements.",
    outcome: "Coordinated cargo storage requirements.",
    icon: Container,
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85",
    tag: "CARGO MANAGEMENT",
  },
  {
    number: "04",
    title: "Distribution Management",
    short: "Connecting storage to destinations",
    description:
      "Coordinate distribution planning, dispatch communication and movement arrangements to help connect stored goods with their intended destinations.",
    outcome: "Structured distribution coordination.",
    icon: Truck,
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1400&q=90",
    tag: "DISTRIBUTION NETWORK",
  },
  {
    number: "05",
    title: "Shipment Tracking Coordination",
    short: "Visibility across cargo movement",
    description:
      "Coordinate shipment-related updates and communication to help businesses stay informed about cargo movement and delivery progress.",
    outcome: "Clearer shipment status communication.",
    icon: MapPin,
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1400&q=90",
    tag: "SHIPMENT VISIBILITY",
  },
];

const flowStages = [
  { title: "Receive", detail: "Cargo receiving coordination", icon: PackageCheck },
  { title: "Organise", detail: "Inventory and storage handling", icon: Boxes },
  { title: "Prepare", detail: "Order and dispatch preparation", icon: ClipboardList },
  { title: "Distribute", detail: "Destination-based movement", icon: Truck },
];

export default function WarehousingDistribution() {
  const [activeOperation, setActiveOperation] = useState(0);

  const current = operations[activeOperation];
  const ActiveIcon = current.icon;

  return (
    <section
      id="warehousing"
      className="relative overflow-hidden bg-[#fffaf5] py-24 text-[#172536] md:py-32"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-orange-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.18em] text-orange-600 shadow-sm">
              <Warehouse size={15} />
              WAREHOUSING & DISTRIBUTION
            </div>

            <h2 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Storage That Moves
              <span className="block text-orange-500">
                Business Forward.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 md:text-lg">
            From organised storage to destination-based distribution,
            coordinated warehouse operations help support a connected and
            efficient international supply chain.
          </p>
        </motion.div>

        {/* Main visual and operation selector */}
        <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Large image panel */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative min-h-[430px] overflow-hidden rounded-[30px] bg-[#14263b] shadow-xl lg:min-h-[590px]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeOperation}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.65 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#101d2c] via-[#101d2c]/20 to-transparent" />

            <div className="absolute left-7 top-7 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-white backdrop-blur-md">
              NEON LOGISTICS NETWORK
            </div>

            <div className="absolute bottom-8 left-7 right-7">
              <p className="text-xs font-bold tracking-[0.2em] text-orange-300">
                {current.tag}
              </p>

              <h3 className="mt-3 max-w-lg text-3xl font-black leading-tight text-white md:text-4xl">
                {current.title}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
                {current.short}
              </p>

              <div className="mt-7 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-orange-300 backdrop-blur-md">
                  <ActiveIcon size={23} />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-white/50">
                    OPERATION
                  </p>
                  <p className="text-sm font-bold text-white">
                    {current.number} / 05
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive operations */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between rounded-[30px] border border-orange-100 bg-white p-6 shadow-[0_20px_60px_rgba(23,37,54,0.06)] sm:p-9"
          >
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-orange-500">
                OUR CAPABILITIES
              </p>
              <h3 className="mt-3 text-2xl font-black text-[#172536] md:text-3xl">
                Coordinated at Every Stage.
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                Explore the key activities that support our warehousing and
                distribution coordination.
              </p>

              <div className="mt-8 space-y-3">
                {operations.map((operation, index) => {
                  const Icon = operation.icon;
                  const isActive = activeOperation === index;

                  return (
                    <button
                      key={operation.number}
                      type="button"
                      onClick={() => setActiveOperation(index)}
                      aria-pressed={isActive}
                      className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                        isActive
                          ? "border-orange-200 bg-[#fff6ed] shadow-sm"
                          : "border-transparent bg-slate-50 hover:border-orange-100 hover:bg-orange-50/50"
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition ${
                          isActive
                            ? "bg-orange-500 text-white"
                            : "bg-white text-slate-500 group-hover:text-orange-500"
                        }`}
                      >
                        <Icon size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-black tracking-widest text-orange-500">
                          {operation.number}
                        </p>
                        <p className="mt-1 text-sm font-extrabold text-[#172536]">
                          {operation.title}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={18}
                        className={`shrink-0 transition ${
                          isActive
                            ? "text-orange-500"
                            : "text-slate-300 group-hover:text-orange-500"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeOperation}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mt-7 rounded-2xl bg-[#14263b] p-5 text-white"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-orange-300" />
                  <p className="text-xs font-black tracking-widest text-orange-200">
                    OPERATION OUTCOME
                  </p>
                </div>
                <p className="mt-3 pl-8 text-sm font-semibold leading-6 text-white/90">
                  {current.outcome}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Distribution workflow */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20"
        >
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-orange-500">
                THE DISTRIBUTION FLOW
              </p>
              <h3 className="mt-3 text-3xl font-black text-[#172536] md:text-4xl">
                From Warehouse to Destination.
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-7 text-slate-500">
              A coordinated sequence designed to connect cargo handling,
              storage and distribution activities.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {flowStages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="relative rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black tracking-widest text-orange-500">
                      0{index + 1}
                    </span>
                    <Icon size={22} className="text-orange-500" />
                  </div>

                  <h4 className="mt-8 text-xl font-black text-[#172536]">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {stage.detail}
                  </p>

                  {index !== 3 && (
                    <ArrowRight
                      size={18}
                      className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-orange-400 lg:block"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 overflow-hidden rounded-[28px] bg-[#14263b] p-8 text-white md:p-10"
        >
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-orange-300">
                CONNECT YOUR SUPPLY CHAIN
              </p>
              <h3 className="mt-3 text-2xl font-black md:text-3xl">
                Looking for coordinated logistics support?
              </h3>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
