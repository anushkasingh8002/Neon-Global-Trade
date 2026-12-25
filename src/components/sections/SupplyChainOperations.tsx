
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PackageSearch,
  Users,
  ShoppingCart,
  FileText,
  ShieldCheck,
  Ship,
  Warehouse,
  Truck,
  Plane,
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Boxes,
  Route,
} from "lucide-react";

const stages = [
  {
    number: "01",
    title: "Product Sourcing",
    description: "Identifying products and suitable sourcing opportunities.",
    detail:
      "Understanding product requirements, exploring sourcing options and identifying suitable products based on buyer specifications.",
    icon: PackageSearch,
    tag: "Sourcing",
  },
  {
    number: "02",
    title: "Supplier Coordination",
    description: "Connecting with suppliers and coordinating requirements.",
    detail:
      "Coordinating product details, supplier communication, availability information and business requirements.",
    icon: Users,
    tag: "Coordination",
  },
  {
    number: "03",
    title: "Purchase Management",
    description: "Organising purchase-related activities and confirmations.",
    detail:
      "Supporting purchase coordination through quotation review, order details, quantities and agreed commercial terms.",
    icon: ShoppingCart,
    tag: "Procurement",
  },
  {
    number: "04",
    title: "Export Documentation",
    description: "Preparing and coordinating relevant trade documents.",
    detail:
      "Coordinating commercial invoices, packing lists, certificates of origin and other applicable export documentation.",
    icon: FileText,
    tag: "Documentation",
  },
  {
    number: "05",
    title: "Customs Coordination",
    description: "Supporting customs-related shipment requirements.",
    detail:
      "Coordinating customs documentation, applicable trade requirements and communication around clearance activities.",
    icon: ShieldCheck,
    tag: "Compliance",
  },
  {
    number: "06",
    title: "International Shipping",
    description: "Coordinating cargo movement across international routes.",
    detail:
      "Supporting shipment coordination through relevant sea, air and land transportation arrangements.",
    icon: Ship,
    tag: "Transportation",
  },
  {
    number: "07",
    title: "Warehousing",
    description: "Coordinating cargo storage and inventory handling.",
    detail:
      "Supporting storage coordination, cargo handling, inventory visibility and distribution preparation.",
    icon: Warehouse,
    tag: "Storage",
  },
  {
    number: "08",
    title: "Final Delivery Coordination",
    description: "Coordinating the final stage of cargo movement.",
    detail:
      "Supporting delivery planning, destination coordination and communication through the final delivery stage.",
    icon: Truck,
    tag: "Delivery",
  },
];

const stageVisuals = [
  {
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    label: "PRODUCT SOURCING",
    description: "Finding the right products for global markets.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    label: "SUPPLIER NETWORK",
    description: "Building connections with suitable suppliers.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    label: "PURCHASE MANAGEMENT",
    description: "Coordinating orders and procurement requirements.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85",
    label: "EXPORT DOCUMENTATION",
    description: "Organising essential international trade documents.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=85",
    label: "CUSTOMS COORDINATION",
    description: "Supporting customs and shipment clearance activities.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=85",
    label: "INTERNATIONAL SHIPPING",
    description: "Connecting international markets through cargo movement.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    label: "WAREHOUSING",
    description: "Coordinating storage, cargo handling and inventory.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=85",
    label: "FINAL DELIVERY",
    description: "Coordinating the final stage of cargo movement.",
  },
];

const transportModes = [
  {
    title: "Sea Freight",
    subtitle: "For international ocean cargo movement",
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1000&q=85",
    icon: Ship,
  },
  {
    title: "Air Freight",
    subtitle: "For air cargo transportation coordination",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85",
    icon: Plane,
  },
  {
    title: "Land Transportation",
    subtitle: "For road-based cargo movement",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85",
    icon: Truck,
  },
];

const journeyImages = [
  {
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85",
    title: "Global Warehousing",
    subtitle: "Cargo storage and handling",
  },
  {
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1100&q=85",
    title: "Port & Cargo Operations",
    subtitle: "International shipment coordination",
  },
];

export default function SupplyChainOperations() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="supply-chain"
      className="overflow-hidden bg-white text-[#172536]"
    >
      {/* CINEMATIC HERO */}
      <div className="relative flex min-h-[640px] items-center overflow-hidden bg-[#14263b] md:min-h-[720px]">
        <img
          src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2000&q=90"
          alt="International cargo ship and shipping containers"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101f32]/95 via-[#101f32]/75 to-[#101f32]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101f32]/70 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
              <Route size={17} className="text-orange-400" />
              NEON · Integrated Supply Chain
            </div>

            <h2 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white md:text-7xl">
              From Source
              <span className="block text-[#ff963e]">To Destination.</span>
              One Connected
              <span className="block">Journey.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Connecting essential supply chain activities through sourcing,
              procurement, documentation, shipping, warehousing and delivery
              coordination.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#supply-chain-journey"
                className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-orange-600"
              >
                Explore The Journey
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#transport-modes"
                className="inline-flex items-center gap-3 rounded-full border border-white/35 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Transportation Modes
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4"
          >
            {[
              { icon: PackageSearch, label: "Sourcing" },
              { icon: FileText, label: "Documentation" },
              { icon: Ship, label: "Shipping" },
              { icon: Truck, label: "Delivery" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center text-white backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/20"
                >
                  <Icon size={23} className="mx-auto mb-2 text-orange-400" />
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
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2.2 }}
            className="h-full bg-orange-500"
          />
        </div>
      </div>

      {/* INTRODUCTION */}
      <div className="relative bg-[#fff7ef] px-6 py-24 md:px-12 md:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
              Beyond Individual Shipments
            </p>

            <h3 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Every stage
              <span className="block text-orange-600">
                works together.
              </span>
            </h3>

            <p className="mt-6 leading-8 text-slate-600">
              International trade involves multiple connected activities.
              Effective coordination between suppliers, purchasing,
              documentation, customs, transportation and delivery helps
              businesses manage their supply chain requirements.
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
              <Globe2 className="mt-1 shrink-0 text-orange-600" size={27} />
              <div>
                <h4 className="font-bold">A Connected Trade Ecosystem</h4>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  From the first product requirement to final delivery
                  coordination.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {journeyImages.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`group relative min-h-[320px] overflow-hidden rounded-[2rem] shadow-lg ${
                  index === 0 ? "mt-10" : "-mb-10"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101f32]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 text-white md:p-7">
                  <h4 className="text-xl font-bold">{item.title}</h4>
                  <p className="mt-2 text-xs text-white/70">
                    {item.subtitle}
                  </p>
                </div>
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
                  <ArrowUpRight size={19} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* INTERACTIVE EIGHT-STAGE JOURNEY */}
      <div
        id="supply-chain-journey"
        className="px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
                The Complete Supply Chain
              </p>
              <h3 className="text-4xl font-extrabold leading-tight md:text-5xl">
                Eight stages.
                <span className="block text-orange-600">
                  One seamless flow.
                </span>
              </h3>
              <p className="mt-5 leading-7 text-slate-500">
                Select any stage to explore how each activity contributes to
                the overall international trade journey.
              </p>
            </motion.div>

            <div className="flex items-center gap-3 rounded-full border border-orange-100 bg-orange-50 px-5 py-3 text-sm font-bold text-orange-700">
              <Boxes size={19} />
              End-to-End Coordination
            </div>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Timeline */}
            <div className="relative">
              <div className="absolute bottom-10 left-[23px] top-10 w-[2px] bg-orange-100" />

              <motion.div
                initial={{ height: "0%" }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2 }}
                className="absolute left-[23px] top-10 w-[2px] bg-orange-500"
              />

              <div className="relative space-y-3">
                {stages.map((stage, index) => {
                  const Icon = stage.icon;
                  const isActive = activeStage === index;

                  return (
                    <motion.button
                      key={stage.number}
                      type="button"
                      onClick={() => setActiveStage(index)}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.07 }}
                      className={`relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 md:p-5 ${
                        isActive
                          ? "border-orange-300 bg-orange-50 shadow-lg shadow-orange-100"
                          : "border-slate-100 bg-white hover:border-orange-200 hover:bg-orange-50/40"
                      }`}
                    >
                      <div
                        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? "bg-orange-500 text-white"
                            : "border border-orange-100 bg-white text-orange-600"
                        }`}
                      >
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-orange-500">
                            STAGE {stage.number}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            {stage.tag}
                          </span>
                        </div>
                        <h4 className="mt-1 font-bold text-[#172536] md:text-lg">
                          {stage.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {stage.description}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={19}
                        className={`shrink-0 transition-colors ${
                          isActive ? "text-orange-600" : "text-slate-300"
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* DYNAMIC ACTIVE STAGE VISUAL PANEL */}
            <div className="sticky top-24 min-h-[590px] overflow-hidden rounded-[2rem] bg-[#14263b] shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0"
                >
                  <motion.img
                    src={stageVisuals[activeStage].image}
                    alt={stages[activeStage].title}
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101f32] via-[#101f32]/50 to-[#101f32]/10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#101f32]/35 to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 flex min-h-[590px] flex-col justify-between p-7 text-white md:p-9">
                <div className="flex items-center justify-between gap-3">
                  <div className="rounded-full border border-white/25 bg-black/20 px-4 py-2 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                    NEON · Supply Chain
                  </div>

                  <div className="rounded-full bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    {String(activeStage + 1).padStart(2, "0")} / 08
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/20 px-4 py-2 text-xs font-bold tracking-wider text-orange-200 backdrop-blur-md">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                      {stageVisuals[activeStage].label}
                    </div>

                    <h4 className="max-w-lg text-3xl font-extrabold leading-tight md:text-4xl">
                      {stages[activeStage].title}
                    </h4>

                    <p className="mt-4 max-w-md text-sm leading-7 text-white/80 md:text-base">
                      {stageVisuals[activeStage].description}
                    </p>

                    <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
                      {stages[activeStage].detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-10 rounded-2xl border border-white/20 bg-black/20 p-5 backdrop-blur-lg">
                  <div className="mb-3 flex items-center justify-between text-xs font-bold">
                    <span className="uppercase tracking-wider text-white/70">
                      Supply Chain Journey
                    </span>
                    <span className="text-orange-400">
                      {Math.round(
                        ((activeStage + 1) / stages.length) * 100,
                      )}
                      %
                    </span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
                    <motion.div
                      className="h-full rounded-full bg-orange-500"
                      animate={{
                        width: `${((activeStage + 1) / stages.length) * 100}%`,
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStage((current) =>
                          Math.max(0, current - 1),
                        )
                      }
                      disabled={activeStage === 0}
                      className="rounded-full border border-white/30 px-5 py-3 text-sm font-bold transition hover:bg-white/15 disabled:opacity-30"
                    >
                      Previous
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveStage((current) =>
                          Math.min(stages.length - 1, current + 1),
                        )
                      }
                      disabled={activeStage === stages.length - 1}
                      className="flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold transition hover:bg-orange-600 disabled:opacity-30"
                    >
                      Next Stage
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TRANSPORTATION MODES */}
      <div
        id="transport-modes"
        className="relative overflow-hidden bg-[#fff6ed] px-6 py-24 md:px-12 md:py-28"
      >
        <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
              Moving Global Commerce
            </p>
            <h3 className="text-4xl font-extrabold md:text-5xl">
              The right route.
              <span className="text-orange-600"> The right mode.</span>
            </h3>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
              Different shipment requirements call for different modes of
              transportation. Explore the key options in international cargo
              movement.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {transportModes.map((mode, index) => {
              const Icon = mode.icon;

              return (
                <motion.div
                  key={mode.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="group relative min-h-[370px] overflow-hidden rounded-[2rem] shadow-xl"
                >
                  <img
                    src={mode.image}
                    alt={mode.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101f32]/95 via-[#101f32]/20 to-transparent" />

                  <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-orange-500">
                    <Icon size={27} />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
                      Transportation {index + 1}
                    </span>
                    <h4 className="mt-3 text-3xl font-extrabold">
                      {mode.title}
                    </h4>
                    <p className="mt-3 text-sm leading-6 text-white/70">
                      {mode.subtitle}
                    </p>
                    <div className="mt-6 flex items-center gap-2 text-sm font-bold text-white transition-colors group-hover:text-orange-400">
                      Explore transportation
                      <ArrowUpRight size={17} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FINAL CTA STRIP */}
      <div className="bg-[#172536] px-6 py-20 text-white md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              <Globe2 size={17} />
              NEON Global Trade
            </div>
            <h3 className="max-w-2xl text-3xl font-extrabold md:text-4xl">
              One connected supply chain. A world of possibilities.
            </h3>
            <p className="mt-4 max-w-xl leading-7 text-white/60">
              Discuss your sourcing, shipping and supply chain coordination
              requirements with our team.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-orange-500 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-orange-600"
          >
            Start A Trade Enquiry
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
