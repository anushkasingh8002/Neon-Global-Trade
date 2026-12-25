
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  ArrowUpRight,
  Globe2,
  ChevronDown,
  LayoutGrid,
} from 'lucide-react'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Global Network', href: '#global-network' },
  { label: 'Contact', href: '#contact' },
]

const sections = [
  { label: 'Home', href: '#home', number: '01' },
  { label: 'Services', href: '#services', number: '02' },
  { label: 'Product Portfolio', href: '#products', number: '03' },
  { label: 'Procurement Solutions', href: '#procurement', number: '04' },
  { label: 'Procurement Network', href: '#procurement-network', number: '05' },
  { label: 'Documentation & Compliance', href: '#documentation', number: '06' },
  { label: 'Customs & Trade Compliance', href: '#customs-compliance', number: '07' },
  { label: 'Quality Assurance', href: '#quality-assurance', number: '08' },
  { label: 'Supply Chain Operations', href: '#supply-chain', number: '09' },
  { label: 'How It Works', href: '#how-it-works', number: '10' },
  { label: 'Warehousing & Distribution', href: '#warehousing', number: '11' },
  { label: 'Global Buyers & Suppliers', href: '#global-network', number: '12' },
  { label: 'Why Choose NEON', href: '#why-neon', number: '13' },
  { label: 'Trusted Worldwide', href: '#trusted-worldwide', number: '14' },
  { label: 'Business Enquiry', href: '#contact', number: '15' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sectionsOpen, setSectionsOpen] = useState(false)

  const closeMenus = () => {
    setMenuOpen(false)
    setSectionsOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/95 shadow-sm backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10 xl:px-16">

        <a
          href="#home"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon-orange text-white">
            <Globe2 size={23} strokeWidth={2.2} />
          </span>

          <span className="text-[27px] font-black tracking-[-1.8px] text-neon-navy">
            NEON<span className="text-neon-orange">.</span>
            <span className="mt-[-3px] block text-[8px] font-semibold tracking-[2.7px] text-gray-500">
              GLOBAL TRADE
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative whitespace-nowrap py-2 text-[12px] font-semibold text-neon-navy/80 transition-colors hover:text-neon-orange xl:text-[13px]"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-neon-orange transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setSectionsOpen(!sectionsOpen)}
              aria-expanded={sectionsOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 text-[12px] font-bold transition-all xl:px-4 xl:text-[13px] ${
                sectionsOpen
                  ? 'border-neon-orange bg-orange-50 text-neon-orange'
                  : 'border-gray-200 text-neon-navy hover:border-neon-orange hover:text-neon-orange'
              }`}
            >
              <LayoutGrid size={15} />
              Explore Sections
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${
                  sectionsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {sectionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-[calc(100%+18px)] z-50 w-[580px] overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-2xl shadow-black/15"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-4">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-neon-orange">
                        Navigate NEON
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-neon-navy">
                        Explore All Sections
                      </h3>
                    </div>
                    <span className="rounded-full bg-orange-50 px-3 py-1.5 text-[10px] font-bold text-neon-orange">
                      15 Sections
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1">
                    {sections.map((section) => (
                      <a
                        key={section.number}
                        href={section.href}
                        onClick={closeMenus}
                        className="group flex items-center gap-3 rounded-lg px-3 py-3 transition-all hover:bg-orange-50"
                      >
                        <span className="text-[10px] font-bold tabular-nums text-gray-400 transition-colors group-hover:text-neon-orange">
                          {section.number}
                        </span>
                        <span className="text-[11px] font-semibold text-neon-navy transition-colors group-hover:text-neon-orange xl:text-xs">
                          {section.label}
                        </span>
                        <ArrowUpRight
                          size={13}
                          className="ml-auto shrink-0 text-gray-300 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-neon-orange group-hover:opacity-100"
                        />
                      </a>
                    ))}
                  </div>

                  <div className="mt-4 border-t border-gray-100 pt-3">
                    <p className="text-center text-[10px] text-gray-400">
                      Choose any section to explore our global trade solutions.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="hidden xl:block">
          <a
            href="#contact"
            className="group flex items-center gap-3 rounded-full bg-neon-orange px-6 py-3 text-[13px] font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-neon-orange-dark"
          >
            Let's Talk
            <ArrowUpRight size={17} className="transition-transform group-hover:rotate-45" />
          </a>
        </div>

        <button
          onClick={() => {
            setMenuOpen(!menuOpen)
            setSectionsOpen(false)
          }}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-neon-navy hover:bg-orange-50 lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-gray-100 bg-white px-6 lg:hidden"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col py-4">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenus}
                  className="border-b border-gray-100 py-3.5 text-sm font-semibold text-neon-navy transition-colors hover:text-neon-orange"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-4">
                <p className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[1.5px] text-neon-orange">
                  <LayoutGrid size={15} />
                  Explore All Sections
                </p>

                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {sections.map((section) => (
                    <a
                      key={section.number}
                      href={section.href}
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-neon-navy transition-colors hover:bg-orange-50 hover:text-neon-orange"
                    >
                      <span className="text-[10px] font-bold text-gray-400">
                        {section.number}
                      </span>
                      {section.label}
                    </a>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                onClick={closeMenus}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-neon-orange px-5 py-3.5 text-center font-bold text-white"
              >
                Let's Talk
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
