import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ShoppingCart,
  Zap,
  Phone,
  MessageCircle,
  Tag,
  Filter,
  X,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import {
  SHOP_BATTERIES,
  SHOP_BATTERY_BRANDS,
  SHOP_VEHICLE_TYPES,
  SHOP_WARRANTIES,
  formatINR,
  COMPANY,
  type ShopBattery,
} from '@/data/content';
import { useCart } from '@/lib/cart';
import { SectionHeading, staggerParent, staggerChild, Reveal } from '../ui/Primitives';

const waLink = (b: ShopBattery) =>
  `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(
    `I am interested in ${b.name} (${b.brand}, ${b.capacity}, ${b.warranty} warranty) priced at ${formatINR(b.price)}. Please confirm availability.`
  )}`;

const AVAIL_COLOR: Record<string, string> = {
  'In Stock': 'bg-secondary-50 text-secondary-600 ring-secondary-100',
  'Limited Stock': 'bg-accent-50 text-accent-600 ring-accent-100',
  'Made to Order': 'bg-primary-50 text-primary-600 ring-primary-100',
};

export const ShopBatteries: React.FC = () => {
  const { add } = useCart();
  const [brandFilter, setBrandFilter] = useState<string[]>([]);
  const [vehicleFilter, setVehicleFilter] = useState<string[]>([]);
  const [warrantyFilter, setWarrantyFilter] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [sort, setSort] = useState<'price-asc' | 'price-desc' | 'rating'>('rating');
  const [showFilters, setShowFilters] = useState(false);

  const toggle = (val: string, arr: string[], set: (v: string[]) => void) =>
    set(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]);

  const filtered = useMemo(() => {
    let list = SHOP_BATTERIES.filter(
      (b) =>
        (brandFilter.length === 0 || brandFilter.includes(b.brand)) &&
        (vehicleFilter.length === 0 || vehicleFilter.includes(b.vehicleType)) &&
        (warrantyFilter.length === 0 || warrantyFilter.includes(b.warranty)) &&
        b.price <= maxPrice
    );
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [brandFilter, vehicleFilter, warrantyFilter, maxPrice, sort]);

  const clearFilters = () => {
    setBrandFilter([]);
    setVehicleFilter([]);
    setWarrantyFilter([]);
    setMaxPrice(20000);
  };

  const activeCount =
    brandFilter.length + vehicleFilter.length + warrantyFilter.length + (maxPrice < 20000 ? 1 : 0);

  const FilterGroup: React.FC<{
    label: string;
    options: string[];
    selected: string[];
    onToggle: (v: string) => void;
  }> = ({ label, options, selected, onToggle }) => (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onToggle(opt)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
              selected.includes(opt)
                ? 'gradient-blue-green text-white shadow-premium'
                : 'bg-white text-slate2 ring-1 ring-primary-100/50 hover:bg-primary-50'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section id="shop-batteries" className="relative overflow-hidden bg-white py-24">
      <motion.div
        className="absolute left-1/2 top-0 h-64 w-[500px] -translate-x-1/2 rounded-full bg-primary-100/30 blur-3xl"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop Batteries"
          title={
            <>
              Buy Batteries <span className="text-gradient-gold">Online</span>
            </>
          }
          subtitle="Genuine batteries from 12+ brands, all in stock with full warranty. Filter by brand, vehicle, capacity and warranty — add to cart, order online and get free doorstep delivery with installation in Bengaluru."
        />

        {/* brand logos strip */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {SHOP_BATTERY_BRANDS.map((brand) => (
              <span
                key={brand}
                className="rounded-full bg-cream px-4 py-2 text-sm font-bold text-ink/60 ring-1 ring-primary-100/40 transition-colors hover:text-primary-600"
              >
                {brand}
              </span>
            ))}
          </div>
        </Reveal>

        {/* filter bar */}
        <Reveal delay={0.15}>
          <div className="mt-10 rounded-3xl bg-cream p-5 ring-1 ring-primary-100/40">
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={() => setShowFilters((s) => !s)}
                className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-premium ring-1 ring-primary-100/40 lg:hidden"
              >
                <Filter className="h-4 w-4 text-primary-600" />
                Filters {activeCount > 0 && `(${activeCount})`}
              </button>
              <div className="hidden items-center gap-2 text-sm font-semibold text-ink lg:flex">
                <Filter className="h-4 w-4 text-primary-600" /> Filter Batteries
              </div>
              <div className="flex items-center gap-2">
                {activeCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1 text-xs font-semibold text-slate2 transition-colors hover:text-red-500"
                  >
                    <X className="h-3 w-3" /> Clear ({activeCount})
                  </button>
                )}
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="rounded-xl border border-primary-100 bg-white px-3 py-2 text-xs font-semibold text-ink outline-none focus:border-primary-400"
                >
                  <option value="rating">Top Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* desktop filters */}
            <div className="hidden gap-6 lg:flex lg:flex-wrap">
              <FilterGroup
                label="Brand"
                options={SHOP_BATTERY_BRANDS}
                selected={brandFilter}
                onToggle={(v) => toggle(v, brandFilter, setBrandFilter)}
              />
              <FilterGroup
                label="Vehicle Type"
                options={SHOP_VEHICLE_TYPES}
                selected={vehicleFilter}
                onToggle={(v) => toggle(v, vehicleFilter, setVehicleFilter)}
              />
              <FilterGroup
                label="Warranty"
                options={SHOP_WARRANTIES}
                selected={warrantyFilter}
                onToggle={(v) => toggle(v, warrantyFilter, setWarrantyFilter)}
              />
              <div className="min-w-[200px]">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate2">
                  Max Price: {formatINR(maxPrice)}
                </p>
                <input
                  type="range"
                  min={500}
                  max={20000}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary-600"
                />
              </div>
            </div>

            {/* mobile filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="flex flex-col gap-5 overflow-hidden lg:hidden"
                >
                  <FilterGroup
                    label="Brand"
                    options={SHOP_BATTERY_BRANDS}
                    selected={brandFilter}
                    onToggle={(v) => toggle(v, brandFilter, setBrandFilter)}
                  />
                  <FilterGroup
                    label="Vehicle Type"
                    options={SHOP_VEHICLE_TYPES}
                    selected={vehicleFilter}
                    onToggle={(v) => toggle(v, vehicleFilter, setVehicleFilter)}
                  />
                  <FilterGroup
                    label="Warranty"
                    options={SHOP_WARRANTIES}
                    selected={warrantyFilter}
                    onToggle={(v) => toggle(v, warrantyFilter, setWarrantyFilter)}
                  />
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate2">
                      Max Price: {formatINR(maxPrice)}
                    </p>
                    <input
                      type="range"
                      min={500}
                      max={20000}
                      step={500}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-primary-600"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* results count */}
        <p className="mt-6 text-sm text-slate2">
          Showing <span className="font-bold text-ink">{filtered.length}</span> of {SHOP_BATTERIES.length} batteries
        </p>

        {/* grid */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((b) => (
              <motion.div
                key={b.id}
                layout
                variants={staggerChild}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-premium ring-1 ring-primary-100/40 transition-shadow hover:shadow-premium-lg"
              >
                {/* image */}
                <div className="relative h-36 overflow-hidden sm:h-40">
                  <img
                    src={b.image}
                    alt={b.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                  <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-primary-600 backdrop-blur">
                    {b.brand}
                  </span>
                  <span
                    className={`absolute right-2 top-2 rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 backdrop-blur ${AVAIL_COLOR[b.availability]}`}
                  >
                    {b.availability}
                  </span>
                  <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-xs font-bold text-ink">
                    <Star className="h-3 w-3 text-accent-500" fill="currentColor" />
                    {b.rating}
                  </span>
                </div>

                {/* body */}
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-sm font-bold text-ink">{b.name}</h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-600">
                      {b.vehicleType}
                    </span>
                    <span className="rounded-md bg-secondary-50 px-2 py-0.5 text-[10px] font-semibold text-secondary-600">
                      {b.capacity}
                    </span>
                  </div>
                  <p className="mt-2 flex items-center gap-1 text-[11px] text-slate2">
                    <ShieldCheck className="h-3 w-3 text-secondary-500" /> {b.warranty} warranty
                  </p>

                  {/* price */}
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-ink">{formatINR(b.price)}</span>
                    {b.oldPrice && (
                      <span className="text-xs text-slate2 line-through">{formatINR(b.oldPrice)}</span>
                    )}
                  </div>

                  {/* actions */}
                  <div className="mt-auto pt-4">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() =>
                          add({
                            id: b.id,
                            name: b.name,
                            price: b.price,
                            image: b.image,
                            brand: b.brand,
                          })
                        }
                        className="flex items-center justify-center gap-1.5 rounded-lg bg-primary-50 px-3 py-2.5 text-xs font-semibold text-primary-600 transition-colors hover:bg-primary-100"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" /> Add to Cart
                      </button>
                      <button
                        onClick={() =>
                          add(
                            { id: b.id, name: b.name, price: b.price, image: b.image, brand: b.brand },
                            1
                          )
                        }
                        className="flex items-center justify-center gap-1.5 rounded-lg gradient-blue-green px-3 py-2.5 text-xs font-semibold text-white shadow-premium transition-transform hover:scale-105"
                      >
                        <Zap className="h-3.5 w-3.5" /> Buy Now
                      </button>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      <a
                        href={`tel:${COMPANY.phoneRaw}`}
                        className="flex items-center justify-center rounded-lg bg-cream px-2 py-2 text-[11px] font-semibold text-primary-600 ring-1 ring-primary-100/50 transition-colors hover:bg-primary-50"
                      >
                        <Phone className="h-3 w-3" /> Call
                      </a>
                      <a
                        href={waLink(b)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center rounded-lg bg-cream px-2 py-2 text-[11px] font-semibold text-secondary-600 ring-1 ring-primary-100/50 transition-colors hover:bg-secondary-50"
                      >
                        <MessageCircle className="h-3 w-3" /> WhatsApp
                      </a>
                      <a
                        href="#contact"
                        className="flex items-center justify-center rounded-lg bg-cream px-2 py-2 text-[11px] font-semibold text-accent-600 ring-1 ring-primary-100/50 transition-colors hover:bg-accent-50"
                      >
                        <Tag className="h-3 w-3" /> Quote
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-10 flex flex-col items-center justify-center gap-3 py-16 text-center">
            <CheckCircle2 className="h-12 w-12 text-primary-200" />
            <p className="text-lg font-bold text-ink">No batteries match your filters</p>
            <button
              onClick={clearFilters}
              className="rounded-xl gradient-blue-green px-5 py-2.5 text-sm font-semibold text-white shadow-premium"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
