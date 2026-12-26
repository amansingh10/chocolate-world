'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function BagDrawer() {
  const { items, isOpen, closeBag, updateQuantity, removeItem, subtotal, clearCart } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = () => {
    setCheckedOut(false);
    closeBag();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[130] bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[140] flex w-full max-w-md flex-col border-l border-[#C58A48]/20 bg-[#180B08] text-[#F5E9D5] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F5E9D5]/10 px-7 py-6">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-[#C58A48]" />
                <h2 className="font-serif text-2xl tracking-wide">Your Bag</h2>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5E9D5]/15 text-[#F5E9D5]/80 hover:border-[#C58A48] hover:text-[#C58A48] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-7 py-6">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#C58A48] bg-[#C58A48]/15 text-[#C58A48]">
                    <Check size={28} />
                  </div>
                  <h3 className="font-serif text-3xl text-[#F5E9D5]">Order Reserved</h3>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F5E9D5]/65">
                    Thank you for exploring Chocolaté. This is an interactive studio demo — no payment has been charged.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-8 border border-[#C58A48] px-7 py-3 text-[10px] uppercase tracking-[0.24em] text-[#C58A48] hover:bg-[#C58A48] hover:text-[#160A07] transition-colors cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <Sparkles size={26} className="mb-4 text-[#C58A48]/60" />
                  <p className="font-serif text-2xl text-[#F5E9D5]/90">Your tasting bag is empty</p>
                  <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#F5E9D5]/55">
                    Explore our single-origin collection or craft a bespoke chocolate bar in the Atelier.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#F5E9D5]/10">
                  {items.map((item) => (
                    <motion.li
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      className="flex gap-4 py-5"
                    >
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#2A130D] border border-[#C58A48]/15">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#3A1B12] to-[#160A07] text-[#C58A48]">
                            <Sparkles size={16} />
                            <span className="mt-1 text-[8px] uppercase tracking-[0.2em]">Custom</span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-lg leading-tight text-[#F5E9D5]">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-[11px] text-[#F5E9D5]/55">{item.subtitle}</p>
                            {item.customMeta && item.customMeta.length > 0 && (
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                {item.customMeta.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-sm bg-[#C58A48]/12 px-1.5 py-0.5 text-[9px] text-[#C58A48]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#F5E9D5]/40 hover:text-[#C58A48] transition-colors cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-[#F5E9D5]/15">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#F5E9D5]/70 hover:text-[#C58A48] cursor-pointer"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-7 text-center text-xs">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#F5E9D5]/70 hover:text-[#C58A48] cursor-pointer"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-sm font-medium text-[#C58A48]">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {!checkedOut && items.length > 0 && (
              <div className="border-t border-[#F5E9D5]/10 bg-[#140806] px-7 py-6 space-y-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F5E9D5]/60">
                  <span>Subtotal</span>
                  <span className="font-serif text-xl tracking-normal text-[#F5E9D5]">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[10px] text-[#F5E9D5]/45">
                  Complimentary insulated packaging included on every small-batch order.
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#C58A48] py-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#160A07] hover:bg-[#D9A363] transition-colors cursor-pointer"
                >
                  Reserve Demo Order
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
