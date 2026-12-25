
import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Ship,
  Plane,
  Truck,
  Globe2,
  PackageCheck,
  CheckCircle2,
} from 'lucide-react'

const transportModes = [
  { name: 'Sea Freight', icon: Ship },
  { name: 'Air Freight', icon: Plane },
  { name: 'Land Transport', icon: Truck },
]

export default function HeroSection() {
  const [transport, setTransport] = useState('Sea Freight')
  const [email, setEmail] = useState('')
  const [requirement, setRequirement] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!email.trim() || !requirement.trim()) return

    window.dispatchEvent(
      new CustomEvent('neon:hero-enquiry', {
        detail: {
          email: email.trim(),
          requirement: requirement.trim(),
          transport,
        },
      })
    )

    setSubmitted(true)
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[850px] items-center overflow-hidden bg-neon-navy pt-28 md:min-h-[900px] md:pt-24"
    >
      <img
        src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2200&q=85"
        alt="International cargo containers at a shipping port"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#101e2d]/95 via-[#172536]/85 to-[#172536]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101e2d]/70 via-transparent to-[#101e2d]/20" />

      <div className="pointer-events-none absolute -right-32 top-32 h-96 w-96 rounded-full bg-neon-orange/20 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-14 px-5 py-20 md:px-10 lg:grid-cols-[1.12fr_0.88fr] lg:px-16 lg:py-24">

        <motion.div
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-neon-orange" />
            <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-white/90 md:text-xs">
              Your Gateway to Global Trade
            </span>
          </div>

          <h1 className="text-[clamp(3.3rem,7vw,6.7rem)] font-black leading-[0.98] tracking-[-0.065em] text-white">
            Connecting
            <br />
            Markets.
            <br />
            <span className="text-neon-orange">Delivering</span>
            <br />
            Opportunities.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            Bringing international trade together through global sourcing,
            export-import coordination and integrated logistics solutions.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group flex items-center gap-3 rounded-full bg-neon-orange px-7 py-4 text-sm font-bold text-white shadow-xl shadow-orange-600/25 transition-all hover:-translate-y-1 hover:bg-neon-orange-dark"
            >
              Start a Business Enquiry
              <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
            </a>
            <a
              href="#services"
              className="flex items-center gap-3 rounded-full border border-white/40 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-neon-navy"
            >
              Explore Our Services
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-5 border-t border-white/20 pt-7">
            {[
              { label: 'EXPORT', icon: PackageCheck },
              { label: 'IMPORT', icon: Globe2 },
              { label: 'LOGISTICS', icon: Ship },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-center gap-2.5">
                  <Icon size={19} className="text-neon-orange" />
                  <span className="text-[11px] font-bold tracking-[2px] text-white/90">
                    {item.label}
                  </span>
                </div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="w-full lg:pl-5"
        >
          <div className="rounded-[28px] border border-white/25 bg-white/[0.96] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl md:p-8">
            <div className="mb-7 flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-[2.5px] text-neon-orange">
                  Let's move business forward
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neon-navy md:text-3xl">
                  Trade Enquiry<span className="text-neon-orange">.</span>
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Tell us what your business needs.
                </p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-neon-orange">
                <Globe2 size={25} />
              </div>
            </div>

            {submitted ? (
              <div className="flex min-h-[330px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={48} className="text-green-600" />
                <h3 className="mt-5 text-xl font-bold text-neon-navy">
                  Enquiry details captured!
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-gray-500">
                  This is a frontend demonstration. Your details have not been
                  sent to a company server yet.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-bold text-neon-orange hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-3 block text-xs font-bold text-neon-navy">
                    Preferred transportation
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {transportModes.map((mode) => {
                      const Icon = mode.icon
                      const active = transport === mode.name
                      return (
                        <button
                          type="button"
                          key={mode.name}
                          onClick={() => setTransport(mode.name)}
                          aria-pressed={active}
                          className={`flex min-h-[83px] flex-col items-center justify-center gap-2 rounded-xl border p-2 text-center transition-all ${
                            active
                              ? 'border-neon-orange bg-orange-50 text-neon-orange'
                              : 'border-gray-200 bg-white text-gray-500 hover:border-orange-300'
                          }`}
                        >
                          <Icon size={22} />
                          <span className="text-[10px] font-bold leading-4">
                            {mode.name}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="trade-email" className="mb-2 block text-xs font-bold text-neon-navy">
                    Business email
                  </label>
                  <input
                    id="trade-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-neon-orange focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label htmlFor="trade-requirement" className="mb-2 block text-xs font-bold text-neon-navy">
                    What are you looking for?
                  </label>
                  <textarea
                    id="trade-requirement"
                    required
                    rows={3}
                    value={requirement}
                    onChange={(event) => setRequirement(event.target.value)}
                    placeholder="Describe your product, shipment or sourcing requirements..."
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-neon-orange focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-neon-orange py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:bg-neon-orange-dark"
                >
                  Submit Enquiry
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-center text-[10px] leading-5 text-gray-400">
                  Selected mode: {transport}. Frontend demonstration; server submission will be configured separately.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] font-bold uppercase tracking-[3px] text-white/60 md:flex">
        <span className="h-8 w-px bg-neon-orange" />
        Discover NEON
      </div>
    </section>
  )
}
