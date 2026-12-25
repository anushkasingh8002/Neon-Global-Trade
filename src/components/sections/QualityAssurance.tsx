
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  ClipboardCheck,
  SearchCheck,
  Ruler,
  PackageCheck,
  FileCheck2,
  CheckCircle2,
  ArrowUpRight,
  ScanLine,
  BadgeCheck,
  ChevronDown,
  Factory,
  Eye,
  Boxes,
} from "lucide-react";

const qualityAreas = [
  {
    number: "01",
    title: "Product Quality Inspection",
    description:
      "Reviewing product condition, appearance and quality requirements before shipment.",
    detail:
      "Inspection coordination can include visual checks, product condition review and verification against agreed quality expectations.",
    icon: SearchCheck,
  },
  {
    number: "02",
    title: "Supplier Quality Verification",
    description:
      "Evaluating supplier-related quality information and capabilities.",
    detail:
      "Supplier verification support helps businesses review relevant supplier information, quality processes and product consistency.",
    icon: Factory,
  },
  {
    number: "03",
    title: "Product Specification Checks",
    description:
      "Checking product details against agreed specifications.",
    detail:
      "Product specifications such as dimensions, material, features and agreed requirements can be reviewed during inspection coordination.",
    icon: Ruler,
  },
  {
    number: "04",
    title: "Packaging Standards",
    description:
      "Reviewing packaging suitability for handling and transportation.",
    detail:
      "Packaging coordination considers product protection, labelling, handling requirements and suitability for the intended shipment.",
    icon: PackageCheck,
  },
  {
    number: "05",
    title: "Pre-shipment Inspection Coordination",
    description:
      "Coordinating quality checks before goods are dispatched.",
    detail:
      "Pre-shipment inspection activities can be coordinated to review goods, quantities, packaging and agreed shipment requirements.",
    icon: ClipboardCheck,
  },
  {
    number: "06",
    title: "Quality Documentation",
    description:
      "Organising inspection records and relevant quality documents.",
    detail:
      "Quality documentation may include inspection reports, specification records, product verification details and supporting documents.",
    icon: FileCheck2,
  },
];

const inspectionStages = [
  {
    title: "Requirement Review",
    subtitle: "Understand product expectations",
    icon: Eye,
  },
  {
    title: "Quality Assessment",
    subtitle: "Review condition and specifications",
    icon: SearchCheck,
  },
  {
    title: "Packaging Verification",
    subtitle: "Check packing and shipment readiness",
    icon: Boxes,
  },
  {
    title: "Inspection Records",
    subtitle: "Coordinate quality documentation",
    icon: FileCheck2,
  },
];

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=85",
    title: "Precision Inspection",
    subtitle: "Product and specification review",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=85",
    title: "Quality Assessment",
    subtitle: "Manufacturing quality processes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85",
    title: "Shipment Readiness",
    subtitle: "Packaging and cargo coordination",
  },
];

export default function QualityAssurance() {
  const [activeArea, setActiveArea] = useState(0);

  return (
    <section
      id="quality-assurance"
      className="overflow-hidden bg-white text-[#172536]"
    >
      {/* HERO */}
      <div className="relative min-h-[590px] overflow-hidden bg-[#14263b] md:min-h-[650px]">
        <img
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2000&q=90"
          alt="Industrial quality inspection and engineering"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101f32]/95 via-[#101f32]/75 to-[#101f32]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101f32]/60 to-transparent" />

        <div className="relative mx-auto flex min-h-[590px] max-w-7xl items-center px-6 py-24 md:min-h-[650px] md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
              <ShieldCheck size={17} className="text-orange-400" />
              NEON Quality Assurance
            </div>

            <h2 className="text-5xl font-extrabold leading-[1.1] text-white md:text-7xl">
              Quality Is
              <span className="block text-[#ff963e]">Never an</span>
              Afterthought.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Supporting quality-focused international trade through product
              inspection coordination, supplier verification and shipment
              readiness checks.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#quality-services"
                className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-orange-600"
              >
                Explore Quality Services
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#quality-process"
                className="inline-flex items-center gap-3 rounded-full border border-white/35 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Our Inspection Process
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-white/10">
          <motion.div
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
            className="h-full bg-orange-500"
          />
        </div>
      </div>

      {/* INTRO + VISUAL GALLERY */}
      <div className="relative bg-[#fff7ef] px-6 py-24 md:px-12 md:py-28">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 grid items-end gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
                Built Around Quality
              </p>
              <h3 className="text-4xl font-extrabold leading-tight md:text-5xl">
                Better visibility.
                <span className="block text-orange-600">
                  More confident trade.
                </span>
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="leading-8 text-slate-600"
            >
              Product quality, supplier information and shipment preparation
              all play an important role in international business. NEON
              coordinates relevant quality-related activities to help buyers
              and suppliers work with clearer expectations.
            </motion.p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {gallery.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.13 }}
                className={`group relative min-h-[330px] overflow-hidden rounded-[2rem] shadow-lg ${
                  index === 0 ? "md:col-span-2" : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#101f32]/90 via-[#101f32]/10 to-transparent" />

                <div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white backdrop-blur-md">
                  {index === 0 ? (
                    <ScanLine size={23} />
                  ) : index === 1 ? (
                    <BadgeCheck size={23} />
                  ) : (
                    <PackageCheck size={23} />
                  )}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                  <h4 className="text-2xl font-extrabold">{item.title}</h4>
                  <p className="mt-2 text-sm text-white/70">
                    {item.subtitle}
                  </p>
                </div>

                <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={19} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* INTERACTIVE QUALITY SERVICES */}
      <div
        id="quality-services"
        className="px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 max-w-3xl"
          >
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
              Our Quality Framework
            </p>
            <h3 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Every detail matters.
              <span className="block text-orange-600">
                Every checkpoint counts.
              </span>
            </h3>
            <p className="mt-5 leading-8 text-slate-500">
              Explore the six essential quality assurance areas covered in
              NEON's international trade coordination approach.
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
            {/* Interactive Checklist */}
            <div className="space-y-3">
              {qualityAreas.map((area, index) => {
                const Icon = area.icon;
                const isActive = activeArea === index;

                return (
                  <motion.button
                    type="button"
                    key={area.number}
                    onClick={() => setActiveArea(index)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 md:p-6 ${
                      isActive
                        ? "border-orange-300 bg-orange-50 shadow-lg shadow-orange-100"
                        : "border-slate-100 bg-white hover:border-orange-200 hover:bg-orange-50/40"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? "bg-orange-500 text-white"
                            : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold text-orange-500">
                          QUALITY CHECK {area.number}
                        </span>
                        <h4 className="mt-1 font-bold text-[#172536] md:text-lg">
                          {area.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {area.description}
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
                          <p className="ml-16 mt-4 border-t border-orange-200 pt-4 text-sm leading-7 text-slate-600">
                            {area.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>

            {/* Inspection Feature Panel */}
            <div className="relative flex min-h-[500px] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#14263b] p-8 text-white md:p-10">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -right-5 -top-5 h-44 w-44 rounded-full border border-white/10" />
              <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                    Inspection Desk
                  </span>
                  <ScanLine className="text-orange-400" size={25} />
                </div>

                <div className="my-12 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 22,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="flex h-56 w-56 items-center justify-center rounded-full border border-dashed border-orange-400/40"
                  >
                    <div className="flex h-40 w-40 items-center justify-center rounded-full border border-orange-400/30 bg-white/5">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full bg-orange-500 shadow-2xl shadow-orange-950/50">
                        <ShieldCheck size={53} />
                      </div>
                    </div>
                  </motion.div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeArea}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-xs font-bold tracking-widest text-orange-400">
                      SELECTED CHECKPOINT {qualityAreas[activeArea].number}
                    </span>
                    <h4 className="mt-3 text-3xl font-extrabold">
                      {qualityAreas[activeArea].title}
                    </h4>
                    <p className="mt-4 leading-7 text-white/65">
                      {qualityAreas[activeArea].detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative mt-10 flex items-center gap-3 border-t border-white/15 pt-6">
                <CheckCircle2 className="text-orange-400" size={22} />
                <span className="text-sm font-semibold text-white/80">
                  Quality-focused shipment coordination
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* INSPECTION PROCESS */}
      <div
        id="quality-process"
        className="relative overflow-hidden bg-[#fff5eb] px-6 py-24 md:px-12 md:py-28"
      >
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600">
              Quality Coordination Process
            </p>
            <h3 className="text-4xl font-extrabold leading-tight md:text-5xl">
              From product review
              <span className="block text-orange-600">
                to shipment readiness.
              </span>
            </h3>
            <p className="mt-5 leading-7 text-slate-600">
              A coordinated approach to reviewing products, specifications,
              packaging and quality records before dispatch.
            </p>
          </div>

          <div className="relative grid gap-10 md:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-10 hidden h-[2px] bg-orange-200 md:block" />

            {inspectionStages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative z-10 text-center"
                >
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[#fff5eb] bg-[#172536] text-orange-400 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:bg-orange-500 hover:text-white">
                    <Icon size={30} />
                  </div>

                  <span className="mx-auto mt-5 flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-xs font-extrabold text-white">
                    0{index + 1}
                  </span>

                  <h4 className="mt-4 text-lg font-bold text-[#172536]">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {stage.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#172536] p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Quality Before Dispatch
              </span>
              <h4 className="mt-3 text-2xl font-extrabold md:text-3xl">
                Make quality part of every shipment.
              </h4>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">
                Inspection scope and acceptance criteria should be agreed
                according to product requirements and applicable standards.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-orange-600"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
