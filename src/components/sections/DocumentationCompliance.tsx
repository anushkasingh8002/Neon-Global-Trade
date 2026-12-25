
import { motion } from "framer-motion";
import {
  FileText,
  ClipboardList,
  Award,
  Ship,
  FileCheck2,
  BookOpenCheck,
  ArrowUpRight,
  Globe2,
  ShieldCheck,
  Stamp,
  PackageCheck,
  CheckCircle2,
  Container,
} from "lucide-react";

const documents = [
  {
    number: "01",
    title: "Commercial Invoice",
    subtitle: "Transaction & product details",
    description:
      "Details of goods, transaction value, buyer and seller information.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Packing List",
    subtitle: "Package & shipment details",
    description:
      "Package contents, quantities, weights and packaging information.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Certificate of Origin",
    subtitle: "Country of origin details",
    description:
      "Documentation identifying the country in which goods originate.",
    icon: Award,
  },
  {
    number: "04",
    title: "Bill of Lading / Airway Bill",
    subtitle: "Transportation documents",
    description:
      "Transport documentation associated with sea and air freight.",
    icon: Ship,
  },
  {
    number: "05",
    title: "Export & Import Documentation",
    subtitle: "Cross-border paperwork",
    description:
      "Relevant paperwork associated with international trade activities.",
    icon: FileCheck2,
  },
  {
    number: "06",
    title: "Trade Documentation Guidance",
    subtitle: "Requirements & guidance",
    description:
      "Guidance on documentation requirements applicable to trade activities.",
    icon: BookOpenCheck,
  },
];

export default function DocumentationCompliance() {
  return (
    <section
      id="documentation"
      className="relative overflow-hidden bg-[#f6f7f9] py-24 text-[#172536] md:py-32"
    >
      {/* Background details */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-slate-200/70" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[450px] w-[450px] rounded-full border border-slate-200/70" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-orange-100/60 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-neon-orange" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-neon-orange">
                International Trade Documentation
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#14263b] md:text-6xl">
              Every Shipment Has
              <span className="block text-neon-orange">
                a Story in Documents.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-slate-600 md:text-base">
            From commercial invoices to transportation records, explore
            the essential paperwork associated with cross-border trade.
          </p>
        </motion.div>

        {/* Main composition */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: Document dossier */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-[580px] flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 text-[#172536] shadow-sm sm:p-10"
          >
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-slate-200/80" />
            <div className="absolute -right-5 -top-5 h-44 w-44 rounded-full border border-slate-200/80" />

            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-slate-400">
                  NEON / TRADE DESK
                </p>
                <h3 className="mt-2 text-xl font-extrabold">
                  Export Documentation
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neon-orange text-white">
                <Stamp size={25} />
              </div>
            </div>

            {/* Document preview */}
            <div className="relative z-10 mx-auto my-10 w-full max-w-[340px]">
              <div className="absolute left-5 top-5 h-[310px] w-full rotate-6 rounded-xl border border-slate-300 bg-white shadow-md" />
              <div className="absolute left-2 top-2 h-[310px] w-full -rotate-3 rounded-xl border border-slate-200 bg-white shadow-md" />

              <div className="relative min-h-[310px] rounded-xl border border-slate-200 bg-white p-7 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-neon-orange">
                      <Globe2 size={21} />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold tracking-wider">
                        NEON
                      </p>
                      <p className="text-[8px] font-semibold uppercase tracking-widest text-slate-400">
                        Global Trade
                      </p>
                    </div>
                  </div>

                  <span className="rounded border border-orange-200 px-2 py-1 text-[8px] font-bold uppercase text-neon-orange">
                    Trade File
                  </span>
                </div>

                <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Document Overview
                </p>

                <h4 className="mt-2 text-2xl font-extrabold tracking-tight">
                  Commercial
                  <span className="block text-neon-orange">Invoice</span>
                </h4>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[8px] font-bold uppercase text-slate-400">
                      Exporter
                    </p>
                    <div className="mt-2 h-1.5 w-24 rounded-full bg-slate-200" />
                    <div className="mt-2 h-1.5 w-16 rounded-full bg-slate-100" />
                  </div>

                  <div>
                    <p className="text-[8px] font-bold uppercase text-slate-400">
                      Consignee
                    </p>
                    <div className="mt-2 h-1.5 w-24 rounded-full bg-slate-200" />
                    <div className="mt-2 h-1.5 w-16 rounded-full bg-slate-100" />
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  {[100, 85, 93, 65].map((width, index) => (
                    <div
                      key={index}
                      className="h-1.5 rounded-full bg-slate-100"
                      style={{ width: `${width}%` }}
                    />
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={19} className="text-emerald-600" />
                    <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500">
                      Compliance Review
                    </span>
                  </div>

                  <FileCheck2 size={20} className="text-emerald-600" />
                </div>

                <div className="absolute bottom-16 right-5 rotate-[-15deg] rounded-full border-2 border-neon-orange/60 px-3 py-2 text-[9px] font-extrabold uppercase tracking-widest text-neon-orange/80">
                  Trade File
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-slate-200 pt-5">
              <div>
                <p className="text-sm font-bold">Documentation Desk</p>
                <p className="mt-1 text-xs text-slate-500">
                  Organised trade information
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#172536] text-white">
                <FileText size={21} />
              </div>
            </div>
          </motion.div>

          {/* Right: Document filing timeline */}
          <div className="flex flex-col justify-center rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-7 flex items-center justify-between border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon-orange">
                  The Document Library
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#14263b]">
                  Essential Trade Documents
                </h3>
              </div>

              <span className="text-sm font-bold text-slate-400">
                01 — 06
              </span>
            </div>

            <div className="relative">
              <div className="absolute bottom-8 left-[23px] top-8 w-px bg-orange-200" />

              <div className="space-y-2">
                {documents.map((document, index) => {
                  const Icon = document.icon;

                  return (
                    <motion.article
                      key={document.number}
                      initial={{ opacity: 0, x: 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.08,
                      }}
                      className="group relative flex gap-5 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-orange-100 hover:bg-orange-50/60 sm:p-5"
                    >
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-orange-50 text-neon-orange transition-all group-hover:border-neon-orange group-hover:bg-neon-orange group-hover:text-white">
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h4 className="font-bold text-[#172536] transition-colors group-hover:text-neon-orange sm:text-lg">
                            {document.title}
                          </h4>

                          <span className="text-[10px] font-bold tracking-widest text-slate-400">
                            {document.number}
                          </span>
                        </div>

                        <p className="mt-1 text-xs font-semibold text-neon-orange">
                          {document.subtitle}
                        </p>

                        <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                          {document.description}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={18}
                        className="mt-1 shrink-0 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-neon-orange"
                      />
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom workflow strip */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 overflow-hidden rounded-2xl bg-neon-orange"
        >
          <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
            <div className="flex items-center gap-4 p-6 sm:p-8">
              <FileText size={27} className="shrink-0 text-white" />
              <div>
                <p className="text-sm font-extrabold text-white">
                  Trade Documents
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Commercial paperwork
                </p>
              </div>
            </div>

            <div className="hidden text-white/60 md:block">
              <ArrowUpRight size={22} />
            </div>

            <div className="flex items-center gap-4 border-t border-white/20 p-6 sm:border-0 sm:p-8">
              <Container size={27} className="shrink-0 text-white" />
              <div>
                <p className="text-sm font-extrabold text-white">
                  Shipment Records
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Transport information
                </p>
              </div>
            </div>

            <div className="hidden text-white/60 md:block">
              <ArrowUpRight size={22} />
            </div>

            <div className="flex items-center gap-4 border-t border-white/20 p-6 sm:border-0 sm:p-8">
              <PackageCheck size={27} className="shrink-0 text-white" />
              <div>
                <p className="text-sm font-extrabold text-white">
                  Trade Coordination
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Documentation guidance
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 flex items-start gap-3 text-xs leading-6 text-slate-500">
          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-neon-orange" />
          <p>
            Documentation requirements may vary based on the goods,
            destination country and applicable trade regulations.
          </p>
        </div>
      </div>
    </section>
  );
}
