
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquareText,
  ClipboardList,
  Users,
  FileCheck,
  Ship,
  PackageCheck,
  ArrowRight,
  Globe2,
  CheckCircle2,
  MoveUpRight,
  CircleDot,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Submit Business Enquiry",
    short: "Tell us what your business needs.",
    description:
      "Begin your trade journey by sharing your enquiry with our team. Tell us whether you are looking to import, export, source products or explore a business partnership.",
    outcome: "Your enquiry is received for initial review.",
    icon: MessageSquareText,
    tag: "INITIAL CONTACT",
  },
  {
    number: "02",
    title: "Share Product Requirements",
    short: "Define your product and shipment needs.",
    description:
      "Share product specifications, quantities, quality expectations, destination details and other relevant requirements to help establish a clear procurement or trade brief.",
    outcome: "A clearer product and requirement brief.",
    icon: ClipboardList,
    tag: "REQUIREMENTS",
  },
  {
    number: "03",
    title: "Supplier / Buyer Coordination",
    short: "Connect the right business requirements.",
    description:
      "We coordinate relevant buyer and supplier communication, helping align product requirements, sourcing expectations and essential commercial details.",
    outcome: "Structured buyer and supplier coordination.",
    icon: Users,
    tag: "GLOBAL NETWORK",
  },
  {
    number: "04",
    title: "Quotation & Confirmation",
    short: "Review commercial terms before proceeding.",
    description:
      "Discuss product pricing, quantities, delivery expectations and applicable commercial terms. Proceed only after the relevant details have been reviewed and confirmed.",
    outcome: "Reviewed quotation and agreed requirements.",
    icon: FileCheck,
    tag: "COMMERCIAL REVIEW",
  },
  {
    number: "05",
    title: "Documentation & Shipment",
    short: "Coordinate trade paperwork and movement.",
    description:
      "Coordinate applicable export or import documentation, customs-related requirements and international freight arrangements for the planned shipment.",
    outcome: "Documentation and shipment coordination.",
    icon: Ship,
    tag: "TRADE EXECUTION",
  },
  {
    number: "06",
    title: "Delivery & Business Follow-up",
    short: "Complete the journey with coordination.",
    description:
      "Coordinate delivery-related communication, shipment updates and post-delivery follow-up to support a transparent business experience.",
    outcome: "Delivery coordination and business follow-up.",
    icon: PackageCheck,
    tag: "FINAL DELIVERY",
  },
];

const journeyImages = [
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=90",
  "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=90",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=90",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=90",
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1600&q=90",
  "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1600&q=90",
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = steps[activeStep];
  const ActiveIcon = currentStep.icon;

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#fff8f1] to-[#fff1e5] py-24 text-[#172536] md:py-32"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-orange-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-96 w-96 rounded-full bg-orange-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold tracking-[0.18em] text-orange-600 shadow-sm">
              <Globe2 size={15} />
              OUR TRADE PROCESS
            </div>

            <h2 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              From First Enquiry
              <span className="block text-orange-500">
                To Final Delivery.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Global trade requires clarity, coordination and the right
              operational approach. Explore how NEON helps structure the
              journey from initial business enquiry to delivery follow-up.
            </p>
            <div className="mt-5 flex items-center gap-3 text-sm font-bold text-[#172536]">
              <span className="h-[2px] w-10 bg-orange-500" />
              A structured approach to global trade
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-[30px] border border-orange-100 bg-white shadow-[0_25px_80px_rgba(23,37,54,0.09)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5 md:px-9">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-orange-500">
                THE NEON TRADE JOURNEY
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-500">
                Six stages. One coordinated process.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold text-orange-700">
              <CircleDot size={13} />
              STEP {String(activeStep + 1).padStart(2, "0")} / 06
            </div>
          </div>

          <div className="grid grid-cols-2 border-b border-slate-100 sm:grid-cols-3 lg:grid-cols-6">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = activeStep === index;
              const isComplete = index < activeStep;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  className={`group relative flex min-h-[150px] flex-col items-start justify-between border-b border-r border-slate-100 p-5 text-left transition-all duration-300 hover:bg-orange-50/70 lg:border-b-0 ${
                    isActive ? "bg-[#fff4e9]" : "bg-white"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`text-xs font-black tracking-widest ${
                        isActive || isComplete
                          ? "text-orange-500"
                          : "text-slate-300"
                      }`}
                    >
                      {step.number}
                    </span>

                    <StepIcon
                      size={19}
                      className={`transition-colors ${
                        isActive
                          ? "text-orange-500"
                          : "text-slate-400 group-hover:text-orange-500"
                      }`}
                    />
                  </div>

                  <div>
                    <p
                      className={`text-sm font-extrabold leading-5 ${
                        isActive ? "text-[#172536]" : "text-slate-600"
                      }`}
                    >
                      {step.title}
                    </p>
                    <div
                      className={`mt-3 h-1 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-full bg-orange-500"
                          : isComplete
                            ? "w-1/2 bg-orange-300"
                            : "w-7 bg-slate-200 group-hover:w-12 group-hover:bg-orange-300"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-[1fr_1fr]">
            <div className="group relative min-h-[340px] overflow-hidden bg-[#172536] lg:min-h-[480px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep}
                  src={journeyImages[activeStep]}
                  alt={currentStep.title}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.65 }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-[#101d2c]/95 via-[#101d2c]/20 to-[#101d2c]/10" />

              <div className="absolute left-7 top-7 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-white backdrop-blur-md">
                NEON GLOBAL TRADE
              </div>

              <div className="absolute bottom-8 left-7 right-7">
                <p className="text-xs font-bold tracking-[0.2em] text-orange-300">
                  {currentStep.tag}
                </p>
                <p className="mt-3 max-w-md text-3xl font-black leading-tight text-white md:text-4xl">
                  {currentStep.title}
                </p>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
                  {currentStep.short}
                </p>
              </div>

              <div className="absolute bottom-8 right-7 hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-md sm:flex">
                <ActiveIcon size={29} />
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                    <ActiveIcon size={30} strokeWidth={1.8} />
                  </div>

                  <p className="text-xs font-black tracking-[0.2em] text-orange-500">
                    STAGE {currentStep.number}
                  </p>

                  <h3 className="mt-3 text-3xl font-black leading-tight text-[#172536] md:text-4xl">
                    {currentStep.title}
                  </h3>

                  <p className="mt-5 text-base leading-8 text-slate-600">
                    {currentStep.description}
                  </p>

                  <div className="mt-9 rounded-2xl border border-orange-100 bg-[#fff8f1] p-5">
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        size={21}
                        className="shrink-0 text-orange-500"
                      />
                      <p className="text-xs font-black tracking-widest text-slate-500">
                        STAGE OUTCOME
                      </p>
                    </div>
                    <p className="mt-3 pl-8 text-sm font-bold leading-6 text-[#172536]">
                      {currentStep.outcome}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => Math.max(0, prev - 1))
                  }
                  disabled={activeStep === 0}
                  className="text-sm font-bold text-slate-500 transition hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Previous stage
                </button>

                <div className="flex items-center gap-2">
                  {steps.map((step, index) => (
                    <button
                      key={step.number}
                      type="button"
                      aria-label={`Go to stage ${index + 1}`}
                      onClick={() => setActiveStep(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeStep === index
                          ? "w-8 bg-orange-500"
                          : "w-2 bg-slate-200 hover:bg-orange-300"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => Math.min(5, prev + 1))
                  }
                  disabled={activeStep === 5}
                  className="flex items-center gap-2 text-sm font-bold text-orange-600 transition hover:gap-3 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next stage
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-10 overflow-hidden rounded-[28px] bg-[#14263b] p-8 text-white md:p-10"
        >
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -right-2 bottom-[-90px] h-56 w-56 rounded-full border border-orange-400/20" />

          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-orange-300">
                YOUR NEXT MOVE
              </p>
              <h3 className="mt-3 max-w-2xl text-2xl font-black leading-tight md:text-3xl">
                Have a product or trade requirement?
                <span className="block text-orange-300">
                  Let's start the conversation.
                </span>
              </h3>
            </div>

            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-950/20 transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Start Your Enquiry
              <MoveUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
