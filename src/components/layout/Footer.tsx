
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowUp,
  Globe2,
  Mail,
  MapPin,
  Ship,
  Plane,
  Truck,
  PackageCheck,
  FileText,
  ShieldCheck,
  Network,
  ClipboardCheck,
  Workflow,
  Warehouse,
  Handshake,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Services", href: "#services" },
  { label: "Product Portfolio", href: "#products" },
  { label: "Procurement Solutions", href: "#procurement" },
  { label: "Procurement Network", href: "#procurement-network" },
  { label: "Documentation & Compliance", href: "#documentation" },
  { label: "Customs & Trade Compliance", href: "#customs-compliance" },
  { label: "Quality Assurance", href: "#quality-assurance" },
  { label: "Supply Chain Operations", href: "#supply-chain" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Warehousing & Distribution", href: "#warehousing" },
  { label: "Global Buyers & Suppliers", href: "#global-network" },
  { label: "Why Choose NEON", href: "#why-neon" },
  { label: "Trusted Worldwide", href: "#trusted-worldwide" },
  { label: "Business Enquiry", href: "#contact" },
];

const serviceLinks = [
  { label: "Sea Freight", icon: Ship, href: "#services" },
  { label: "Air Freight", icon: Plane, href: "#services" },
  { label: "Land Transportation", icon: Truck, href: "#services" },
  { label: "Warehousing & Distribution", icon: PackageCheck, href: "#warehousing" },
  { label: "Trade Documentation", icon: FileText, href: "#documentation" },
  { label: "Customs Coordination", icon: ShieldCheck, href: "#customs-compliance" },
  { label: "Quality Assurance", icon: ClipboardCheck, href: "#quality-assurance" },
  { label: "Supply Chain Operations", icon: Workflow, href: "#supply-chain" },
  { label: "Procurement Network", icon: Network, href: "#procurement-network" },
  { label: "Business Partnerships", icon: Handshake, href: "#global-network" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#101f32] text-white">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#f47b20] via-[#ffae66] to-[#f47b20]" />

      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full border-[55px] border-white/[0.025]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#f47b20]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 md:px-12 md:pt-28">
        <div className="grid gap-12 border-b border-white/15 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f47b20]">
                <Globe2 size={31} className="text-white" />
              </div>

              <div>
                <span className="block text-3xl font-black tracking-[0.12em]">
                  NEON
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#ff9847]">
                  Global Trade
                </span>
              </div>
            </a>

            <h2 className="mt-9 max-w-xl text-3xl font-bold leading-tight md:text-5xl">
              Connecting Markets.
              <br />
              <span className="text-[#ff913f]">
                Enabling Global Trade.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/60">
              NEON Global Trade focuses on international sourcing,
              procurement, export-import coordination and logistics support
              to help businesses navigate global trade requirements.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="rounded-[26px] border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm md:p-9"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff9847]">
              Have a trade requirement?
            </p>

            <h3 className="mt-4 text-2xl font-bold leading-snug md:text-3xl">
              Let's discuss your next business opportunity.
            </h3>

            <a
              href="#contact"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#f47b20] px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#172536]"
            >
              Start an Enquiry
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        <div className="grid gap-12 border-b border-white/15 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-white">
              Explore NEON
            </h4>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-[#ff9847]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-white">
              Trade Services
            </h4>

            <ul className="space-y-4">
              {serviceLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-3 text-sm text-white/55 transition hover:text-[#ff9847]"
                    >
                      <Icon size={16} className="shrink-0 text-[#f47b20]" />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h4 className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-white">
              Product Categories
            </h4>

            <ul className="space-y-4 text-sm text-white/55">
              {[
                "Agricultural Products",
                "Industrial Machinery",
                "Textiles & Garments",
                "Electronics & Electrical",
                "Industrial Raw Materials",
                "Consumer Goods",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#products"
                    className="transition hover:text-[#ff9847]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#procurement"
              className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-[#ff9847] transition hover:text-white"
            >
              Explore Procurement
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <h4 className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-white">
              Business Enquiries
            </h4>

            <p className="mb-6 text-sm leading-7 text-white/55">
              Have questions about sourcing, exports, imports or logistics?
              Share your requirements through our enquiry section.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#ff9847] transition hover:text-white"
            >
              Contact NEON
              <ArrowUpRight size={17} />
            </a>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3 text-xs text-white/50">
                <Mail size={16} className="text-[#f47b20]" />
                Business enquiry form
              </div>

              <div className="flex items-center gap-3 text-xs text-white/50">
                <MapPin size={16} className="text-[#f47b20]" />
                International trade focus
              </div>

              <div className="flex items-center gap-3 text-xs text-white/50">
                <Warehouse size={16} className="text-[#f47b20]" />
                Logistics & distribution
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 py-8 sm:flex-row sm:items-center">
          <p className="text-xs leading-6 text-white/40">
            © {currentYear} NEON Global Trade. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs text-white/45">
            <span>Export & Import</span>
            <span className="h-1 w-1 rounded-full bg-[#f47b20]" />
            <span>Global Procurement</span>
            <span className="h-1 w-1 rounded-full bg-[#f47b20]" />
            <span>Logistics Coordination</span>
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#f47b20] hover:bg-[#f47b20]"
          >
            <ArrowUp
              size={19}
              className="transition-transform group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
