import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Send, Phone } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/lib/cart';
import { supabase } from '@/lib/supabase';
import { COMPANY, formatINR, WHATSAPP_LINK } from '@/data/content';

export const CartDrawer: React.FC = () => {
  const { items, remove, setQty, total, count, isOpen, close, clear } = useCart();
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const placeOrder = async () => {
    if (items.length === 0) return;
    setPlacing(true);
    const orderText = items
      .map((i) => `${i.name} (${i.brand}) × ${i.qty} = ${formatINR(i.price * i.qty)}`)
      .join('\n');
    await supabase.from('enquiries').insert({
      type: 'online_order',
      message: `Order:\n${orderText}\nTotal: ${formatINR(total)}`,
    });
    setPlacing(false);
    setPlaced(true);
    clear();
    setTimeout(() => {
      setPlaced(false);
      close();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[80] bg-ink/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 z-[81] flex h-full w-full max-w-md flex-col bg-cream shadow-premium-lg"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-primary-100 bg-white px-5 py-4">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                <ShoppingBag className="h-5 w-5 text-primary-600" />
                Your Cart {count > 0 && `(${count})`}
              </h3>
              <button
                onClick={close}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary-600 transition-colors hover:bg-primary-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {placed ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary-50">
                  <Send className="h-8 w-8 text-secondary-600" />
                </div>
                <p className="text-lg font-bold text-ink">Order Placed!</p>
                <p className="text-sm text-slate2">
                  We will call you shortly to confirm delivery and installation details.
                </p>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-50">
                  <ShoppingBag className="h-8 w-8 text-primary-300" />
                </div>
                <p className="text-lg font-bold text-ink">Your cart is empty</p>
                <p className="text-sm text-slate2">Add batteries from the Shop section to get started.</p>
              </div>
            ) : (
            <>
              {/* items */}
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <div className="flex flex-col gap-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 rounded-2xl bg-white p-3 shadow-premium ring-1 ring-primary-100/40"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 flex-shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-bold text-ink">{item.name}</p>
                            <p className="text-xs text-slate2">{item.brand}</p>
                          </div>
                          <button
                            onClick={() => remove(item.id)}
                            className="text-slate2 transition-colors hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setQty(item.id, item.qty - 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 text-primary-600"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold text-ink">{item.qty}</span>
                            <button
                              onClick={() => setQty(item.id, item.qty + 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 text-primary-600"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-primary-700">
                            {formatINR(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* footer */}
              <div className="border-t border-primary-100 bg-white px-5 py-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-slate2">Total ({count} items)</span>
                  <span className="text-xl font-bold text-ink">{formatINR(total)}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={placeOrder}
                    disabled={placing}
                    className="flex w-full items-center justify-center gap-2 rounded-xl gradient-blue-green px-5 py-3 text-sm font-semibold text-white shadow-premium transition-all hover:shadow-premium-lg disabled:opacity-60"
                  >
                    {placing ? 'Placing…' : (
                      <>
                        <Send className="h-4 w-4" /> Place Order & Book Delivery
                      </>
                    )}
                  </button>
                  <a
                    href={`${WHATSAPP_LINK}&text=${encodeURIComponent(
                      `I would like to order:\n${items.map((i) => `${i.name} × ${i.qty}`).join('\n')}\nTotal: ${formatINR(total)}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-secondary-50 px-5 py-3 text-sm font-semibold text-secondary-600 ring-1 ring-secondary-100 transition-colors hover:bg-secondary-100"
                  >
                    Order via WhatsApp
                  </a>
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-600 ring-1 ring-primary-100 transition-colors hover:bg-primary-100"
                  >
                    <Phone className="h-4 w-4" /> Call to Order: {COMPANY.phone}
                  </a>
                </div>
                <p className="mt-3 text-center text-xs text-slate2">
                  Free doorstep delivery & installation in Bengaluru. Old-battery exchange available.
                </p>
              </div>
            </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
