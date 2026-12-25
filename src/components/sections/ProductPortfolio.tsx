
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ArrowRight, Globe2 } from 'lucide-react'

const categories = [
  'All Categories',
  'Agriculture',
  'Machinery',
  'Textiles',
  'Electronics',
  'Raw Materials',
  'Consumer Goods',
  'Other Products',
]

const products = [
  {
    id: 1,
    category: 'Agriculture',
    title: 'Agricultural Products',
    subtitle: 'FRESHNESS MEETS GLOBAL COMMERCE',
    description:
      'Explore sourcing opportunities for agricultural produce, grains, pulses, spices and other farm-based commodities.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
    number: '01',
  },
  {
    id: 2,
    category: 'Machinery',
    title: 'Industrial Machinery',
    subtitle: 'POWERING INDUSTRIAL OPERATIONS',
    description:
      'Industrial equipment, machinery components, production tools and equipment sourcing requirements.',
    image:
      'https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1000&q=85',
    number: '02',
  },
  {
    id: 3,
    category: 'Textiles',
    title: 'Textiles & Garments',
    subtitle: 'FABRICS WITHOUT BORDERS',
    description:
      'Explore textile materials, fabrics, garments, apparel and related merchandise categories.',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85',
    number: '03',
  },
  {
    id: 4,
    category: 'Electronics',
    title: 'Electronics & Electrical',
    subtitle: 'CONNECTING MODERN INDUSTRIES',
    description:
      'Electronic equipment, electrical components, accessories and technology-related product categories.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
    number: '04',
  },
  {
    id: 5,
    category: 'Raw Materials',
    title: 'Industrial Raw Materials',
    subtitle: 'THE FOUNDATION OF PRODUCTION',
    description:
      'Source materials, industrial inputs, metals and other raw material procurement requirements.',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85',
    number: '05',
  },
  {
    id: 6,
    category: 'Consumer Goods',
    title: 'Consumer Goods',
    subtitle: 'EVERYDAY PRODUCTS, GLOBAL REACH',
    description:
      'Household merchandise, lifestyle products, daily-use goods and general consumer product categories.',
    image:
      'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1000&q=85',
    number: '06',
  },
  {
    id: 7,
    category: 'Other Products',
    title: 'Packaging & Materials',
    subtitle: 'SUPPORTING GLOBAL COMMERCE',
    description:
      'Packaging materials, industrial packaging solutions and associated business supply requirements.',
    image:
      'https://images.unsplash.com/photo-1607166452427-7e4477079cb9?auto=format&fit=crop&w=1000&q=85',
    number: '07',
  },
]

export default function ProductPortfolio() {
  const [activeCategory, setActiveCategory] = useState('All Categories')

  const filteredProducts =
    activeCategory === 'All Categories'
      ? products
      : products.filter((product) => product.category === activeCategory)

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-white px-5 py-24 md:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1440px]">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-neon-orange" />
              <span className="text-[11px] font-extrabold tracking-[3px] text-neon-orange">
                OUR PRODUCT UNIVERSE
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-[-2px] text-neon-navy md:text-6xl lg:text-7xl">
              Explore Our
              <br />
              Global <span className="text-neon-orange">Portfolio.</span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-gray-600">
              Discover diverse product categories across international
              markets. From agricultural commodities to industrial
              equipment, explore sourcing and trade opportunities
              tailored to your business requirements.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-bold text-neon-navy">
              <Globe2 size={17} className="text-neon-orange" />
              MULTIPLE INDUSTRIES. ONE TRADE CONNECTION.
            </div>
          </div>
        </motion.div>

        {/* Category filter */}
        <div className="mt-14 flex flex-wrap gap-2.5 border-b border-gray-200 pb-7">
          {categories.map((category) => {
            const active = activeCategory === category

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={active}
                className={`rounded-full border px-5 py-3 text-xs font-bold transition-all duration-300 ${
                  active
                    ? 'border-neon-orange bg-neon-orange text-white shadow-lg shadow-orange-500/20'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-neon-orange hover:text-neon-orange'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Product grid */}
        {activeCategory === 'All Categories' ? (
          <motion.div
            layout
            className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className="group overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-gray-200/70"
                >
                  {/* Clickable product image */}
                  <button
                    type="button"
                    onClick={() => setActiveCategory(product.category)}
                    aria-label={`Explore ${product.category}`}
                    className="relative block h-[250px] w-full overflow-hidden bg-gray-100 text-left"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-neon-navy/55 to-transparent opacity-70" />

                    {/* Clickable category label */}
                    <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-[9px] font-extrabold tracking-[1.5px] text-neon-navy transition-all group-hover:bg-neon-orange group-hover:text-white">
                      {product.category.toUpperCase()}
                    </span>

                    <span className="absolute bottom-5 right-5 text-5xl font-black text-white/70">
                      {product.number}
                    </span>
                  </button>

                  <div className="p-6 md:p-7">
                    <p className="text-[9px] font-extrabold tracking-[2px] text-neon-orange">
                      {product.subtitle}
                    </p>

                    <h3 className="mt-3 text-xl font-extrabold tracking-tight text-neon-navy transition-colors group-hover:text-neon-orange">
                      {product.title}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">
                      {product.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                      <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-gray-400">
                        Product Category
                      </span>

                      <button
                        type="button"
                        onClick={() => setActiveCategory(product.category)}
                        aria-label={`View ${product.category} category`}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-neon-orange transition-all duration-300 hover:bg-neon-orange hover:text-white"
                      >
                        <ArrowUpRight size={19} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            {filteredProducts[0] && (
              <motion.article
                key={filteredProducts[0].id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="relative mt-10 grid overflow-hidden rounded-[28px] border border-gray-100 bg-[#F8F8F6] shadow-xl shadow-gray-200/50 lg:grid-cols-2"
              >
                {/* Featured category image */}
                <div className="group relative min-h-[350px] overflow-hidden lg:min-h-[550px]">
                  <img
                    src={filteredProducts[0].image}
                    alt={filteredProducts[0].title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-neon-navy/80 via-transparent to-neon-navy/20" />

                  <span className="absolute left-7 top-7 rounded-full border border-white/40 bg-white/15 px-5 py-3 text-[10px] font-bold tracking-[2px] text-white backdrop-blur-lg">
                    {filteredProducts[0].category.toUpperCase()} COLLECTION
                  </span>

                  <div className="absolute bottom-8 left-8 right-8">
                    <span className="text-sm font-bold tracking-[3px] text-orange-300">
                      {filteredProducts[0].number} / PRODUCT PORTFOLIO
                    </span>

                    <h3 className="mt-3 text-3xl font-black text-white md:text-5xl">
                      {filteredProducts[0].title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/80">
                      {filteredProducts[0].subtitle}
                    </p>
                  </div>
                </div>

                {/* Featured category information */}
                <div className="relative flex flex-col justify-center overflow-hidden p-7 md:p-12 lg:p-14">
                  <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-200/40 blur-[90px]" />

                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.65, delay: 0.15 }}
                    className="relative"
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-[2px] w-9 bg-neon-orange" />
                      <span className="text-[10px] font-extrabold tracking-[3px] text-neon-orange">
                        CATEGORY SPOTLIGHT
                      </span>
                    </div>

                    <h3 className="mt-7 text-3xl font-black leading-tight tracking-tight text-neon-navy md:text-4xl">
                      Discover new
                      <br />
                      <span className="text-neon-orange">
                        trade possibilities.
                      </span>
                    </h3>

                    <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
                      {filteredProducts[0].description}
                    </p>

                    <div className="mt-9">
                      <h4 className="text-xs font-extrabold uppercase tracking-[2px] text-neon-navy">
                        Explore sourcing requirements
                      </h4>

                      <div className="mt-5 space-y-4">
                        {[
                          'Product specifications and requirements',
                          'Supplier identification and sourcing',
                          'Procurement and bulk order coordination',
                        ].map((item, index) => (
                          <motion.div
                            key={item}
                            initial={{ opacity: 0, x: 15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.25 + index * 0.12 }}
                            className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white/80 p-4 transition-all hover:border-orange-300 hover:shadow-md"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-sm font-black text-neon-orange">
                              0{index + 1}
                            </span>

                            <span className="text-sm font-semibold text-neon-navy">
                              {item}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-9 flex flex-wrap items-center gap-4">
                      <a
                        href="#contact"
                        className="group inline-flex items-center gap-3 rounded-full bg-neon-orange px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:-translate-y-1 hover:bg-neon-orange-dark"
                      >
                        Enquire About This Category
                        <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setActiveCategory('All Categories')}
                        className="text-xs font-bold text-neon-navy underline decoration-orange-300 underline-offset-4 hover:text-neon-orange"
                      >
                        View All Products
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col justify-between gap-6 rounded-[24px] bg-neon-navy p-8 md:flex-row md:items-center md:p-12">
          <div>
            <span className="text-[10px] font-extrabold tracking-[2.5px] text-orange-400">
              HAVE A SPECIFIC PRODUCT IN MIND?
            </span>

            <h3 className="mt-3 max-w-2xl text-2xl font-extrabold leading-snug text-white md:text-3xl">
              Let's explore the right sourcing opportunities for your business.
            </h3>
          </div>

          <a
            href="#contact"
            className="flex shrink-0 items-center justify-center gap-3 rounded-full bg-neon-orange px-7 py-4 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-neon-orange-dark"
          >
            Discuss Your Product
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  )
}
