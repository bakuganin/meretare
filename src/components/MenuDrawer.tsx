/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import { X, Flame, Eye, Leaf, ShieldAlert, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuDrawer({ isOpen, onClose }: MenuDrawerProps) {
  const [activeCategory, setActiveCategory] = useState<'starters' | 'mains' | 'desserts'>('starters');

  const categories = {
    starters: 'Закуски и Похлебки',
    mains: 'Горячие Блюда',
    desserts: 'Изысканные Десерты',
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" id="menu-drawer-wrapper">
      {/* Backdrop with elegant transparency & blur */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="absolute inset-0 bg-teal-dark/40 backdrop-blur-md cursor-pointer" 
        onClick={onClose}
      />

      {/* Drawer Container (Sandy off-white) */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="relative w-full max-w-xl bg-[#fafdfd] border-l border-sea-muted/20 h-full flex flex-col justify-between shadow-2xl z-10 overflow-hidden"
        id="menu-drawer-container"
      >
        
        {/* Header - Soft Sandy to Sea Mist Gradient */}
        <div className="p-6 border-b border-sea-muted/10 bg-gradient-to-r from-sand-cream/30 to-sea-light flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-teal-deep uppercase tracking-widest block mb-1">
              Традиции балтийского моря
            </span>
            <h3 className="text-2xl font-serif text-teal-dark tracking-wide font-medium">
              Меню Ресторана Meretare
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-earth-dark hover:text-teal-dark bg-sea-light hover:bg-[#cae6e9] p-2 rounded-full transition-all duration-300 hover:scale-110 active:scale-90 focus:outline-none cursor-pointer shadow-sm"
            id="close-menu-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex border-b border-sea-muted/10 bg-sand-pale px-3 py-3.5 gap-2">
          {(Object.keys(categories) as Array<keyof typeof categories>).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-deep to-sea-muted text-white font-semibold shadow-sm'
                    : 'text-earth-dark hover:text-teal-dark hover:bg-sea-light/60'
                }`}
                id={`menu-tab-${cat}`}
              >
                {categories[cat]}
              </button>
            );
          })}
        </div>

        {/* Content Box (Scrollable list with clean pastel cards, replaced with beautiful Under Construction message) */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col items-center justify-center bg-gradient-to-b from-white to-sand-pale/35 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="max-w-sm mx-auto p-6 bg-white border border-sea-muted/15 rounded-2xl shadow-sm space-y-4"
              id="menu-under-construction"
            >
              <div className="w-12 h-12 bg-sand-cream rounded-full flex items-center justify-center text-teal-deep mx-auto">
                <Compass className="w-6 h-6 animate-[spin_10s_linear_infinite]" />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-teal-deep uppercase tracking-widest pl-0.5 block">
                  Обновление концепции
                </span>
                <h4 className="text-xl font-serif text-teal-dark font-medium">
                  Раздел в разработке
                </h4>
                <p className="text-xs sm:text-sm text-earth-dark/90 leading-relaxed font-sans">
                  Мы усердно трудимся над обновлением сезонного меню традиционной балтийской кухни. Совсем скоро здесь появится полный список изысканных блюд этой категории.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Note */}
        <div className="p-6 border-t border-sea-muted/10 bg-gradient-to-r from-[#fafdfd] to-sand-pale text-center">
          <p className="text-[11px] text-earth-grey mb-1 leading-normal font-sans">
            * Цены указаны в евро, НДС 22% включен в стоимость заведения.
          </p>
          <p className="text-[11px] text-earth-grey leading-normal font-sans">
            Если у вас есть особые пожелания или аллергия, пожалуйста, сообщите об этом нашему официанту.
          </p>
        </div>

      </motion.div>
    </div>
  );
}
