
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Ship,
  Plane,
  Truck,
  Warehouse,
  FileCheck2,
} from 'lucide-react'

const services = [
  {
    number: '01',
    title: 'Sea Freight',
    category: 'OCEAN LOGISTICS',
    description:
      'Coordinate international ocean cargo movements through container shipping and sea freight solutions.',
    image:
      'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1000&q=85',
    icon: Ship,
  },
  {
    number: '02',
    title: 'Air Freight',
    category: 'AIR CARGO',
    description:
      'Support time-sensitive international cargo movements through coordinated air freight services.',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85',
    icon: Plane,
  },
  {
    number: '03',
    title: 'Land Transportation',
    category: 'ROAD LOGISTICS',
    description:
      'Coordinate road transportation and cargo movement across domestic and international trade routes.',
    image:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85',
    icon: Truck,
  },
  {
    number: '04',
    title: 'Warehouse & Distribution',
    category: 'STORAGE SOLUTIONS',
    description:
      'Coordinate cargo storage, inventory handling, warehouse operations and distribution requirements.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
    icon: Warehouse,
  },
  {
    number: '05',
    title: 'Customs Clearance',
    category: 'TRADE FACILITATION',
    description:
      'Support customs clearance coordination and the documentation required for international shipments.',
    image:
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=85',
    icon: FileCheck2,
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' as const },
  },
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F7F7F5] px-5 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-orange-200/30 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px]">

        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-neon-orange" />
              <span className="text-[11px] font-extrabold tracking-[3px] text-neon-orange">
                WHAT WE DO
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-[-2px] text-neon-navy md:text-6xl lg:text-7xl">
              Moving Business
              <br />
              <span className="text-neon-orange">Beyond Borders.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-base leading-8 text-gray-600">
              International trade requires more than transportation.
              NEON brings sourcing, freight coordination, storage and
              customs-related support together to help businesses
              navigate their global trade requirements.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-neon-orange transition-all hover:gap-5"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.article
                variants={cardVariants}
                key={service.number}
                whileHover={{ y: -8 }}
                className={`group relative overflow-hidden rounded-[22px] bg-neon-navy shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-orange-900/15 ${
                  index < 3
                    ? 'lg:col-span-2'
                    : 'lg:col-span-3'
                }`}
              >
                <div className="relative h-[330px] overflow-hidden md:h-[370px]">
                  <img
                    src={service.image}
                    alt={`${service.title} logistics`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101e2d] via-[#101e2d]/35 to-transparent" />

                  <span className="absolute left-6 top-6 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[10px] font-bold tracking-[2px] text-white backdrop-blur-md">
                    {service.category}
                  </span>

                  <span className="absolute right-6 top-6 text-4xl font-black text-white/50">
                    {service.number}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-neon-orange text-white shadow-lg shadow-orange-900/30 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/75">
                      {service.description}
                    </p>

                    <a
                      href="#contact"
                      aria-label={`Enquire about ${service.title}`}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-white transition-all group-hover:text-orange-300"
                    >
                      Explore Service
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>

                <div className="h-1 w-0 bg-neon-orange transition-all duration-500 group-hover:w-full" />
              </motion.article>
            )
          })}
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-gray-200 pt-8">
          <p className="text-xs font-medium leading-6 text-gray-500">
            Integrated transportation and trade coordination solutions.
          </p>
          <a
            href="#products"
            className="group inline-flex items-center gap-3 rounded-full border border-neon-navy/20 px-6 py-3 text-xs font-bold text-neon-navy transition-all hover:border-neon-orange hover:bg-neon-orange hover:text-white"
          >
            Explore Our Products
            <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
          </a>
        </div>
      </div>
    </section>
  )
}
