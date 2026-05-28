/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { INITIAL_TABLES } from '../data';
import { RestaurantTable, ReservationState } from '../types';
import { X, Calendar, Clock, Users, CheckCircle2, ChevronRight, Utensils, Zap, Flame, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TableSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingState: ReservationState;
  onConfirm: (reservation: ReservationState) => void;
}

export default function TableSelectionModal({
  isOpen,
  onClose,
  bookingState,
  onConfirm,
}: TableSelectionModalProps) {
  const [tables, setTables] = useState<RestaurantTable[]>(INITIAL_TABLES);
  const [selectedTableId, setSelectedTableId] = useState<number | undefined>(bookingState.tableId || 3);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [success, setSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<ReservationState | null>(null);

  const selectedTable = tables.find((t) => t.id === selectedTableId);

  const handleTableClick = (table: RestaurantTable) => {
    // Selection disabled under design update
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTableId || !name || !phone) return;

    const details: ReservationState = {
      ...bookingState,
      tableId: selectedTableId,
      customerName: name,
      customerPhone: phone,
      confirmed: true,
    };

    setBookingDetails(details);
    setSuccess(true);
    onConfirm(details);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" id="table-reservation-modal">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-teal-dark/45 backdrop-blur-md" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="relative w-full max-w-5xl bg-white border border-sea-muted/20 rounded-2xl md:overflow-hidden shadow-2xl flex flex-col md:flex-row h-[90vh] md:h-auto max-h-[90vh] overflow-y-auto md:overflow-y-hidden z-10"
      >
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-earth-dark hover:text-teal-dark bg-sea-light hover:bg-[#cae6e9] p-2 rounded-full transition-all duration-300 hover:scale-110 active:scale-90 z-20 focus:outline-none cursor-pointer shadow-sm"
          id="close-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>
 
        <AnimatePresence mode="wait">
          {!success ? (
            <>
              {/* Left Side: Dynamic Interactive Restaurant Floor Plan (Under Development) */}
              <div className="w-full md:w-3/5 p-5 md:p-6 bg-sand-pale flex flex-col justify-between md:overflow-y-auto border-b md:border-b-0 md:border-r border-sea-muted/10 shrink-0">
                <div>
                  <h3 className="text-xl font-sans text-teal-dark tracking-[0.01em] mb-1 font-bold leading-snug">
                    Интерактивная карта Meretare
                  </h3>
                  <p className="text-xs text-earth-dark mb-6 leading-relaxed">
                    Онлайн-выбор конкретных столов в реальном времени.
                  </p>
 
                  {/* Floor Plan Box replaces tables layout */}
                  <div className="relative h-[220px] sm:h-[260px] md:h-[300px] bg-white rounded-xl border border-sea-muted/15 p-6 overflow-hidden shadow-inner flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-12 h-12 bg-sand-cream rounded-full flex items-center justify-center text-teal-deep">
                      <Compass className="w-6 h-6 animate-[spin_12s_linear_infinite]" />
                    </div>
                    <div className="space-y-1.5 max-w-sm">
                      <span className="text-[10px] font-mono font-bold text-teal-deep uppercase tracking-widest block">
                        3D Интерактивная схема
                      </span>
                      <h4 className="text-base sm:text-lg font-sans text-teal-dark font-extrabold tracking-[0.01em] leading-snug">
                        Схема залов находится в разработке
                      </h4>
                      <p className="text-xs text-earth-dark/90 leading-relaxed font-sans">
                        Мы оцифровываем точное расположение столов и каминной зоны по реальной фотографии интерьера. Совсем скоро здесь появится трехмерная интерактивная схема зала.
                      </p>
                      <div className="pt-1.5">
                        <span className="inline-block text-[10px] bg-sea-light border border-sea-muted/20 text-teal-deep font-bold tracking-wider px-3py-1 rounded-full uppercase">
                          Автовыбор столика у окна активен
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
 
                {/* Selected Table Area Info */}
                <div className="mt-4 bg-sand-pale/60 border border-rose-sand/35 p-4 rounded-xl">
                  {selectedTable ? (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-teal-deep uppercase tracking-wider block">
                          Автоподбор лучшей зоны
                        </span>
                        <p className="text-sm font-serif font-medium text-teal-dark">
                          Выбран {selectedTable.name} ({selectedTable.areaDescription})
                        </p>
                      </div>
                      <div className="text-xs px-2.5 py-1 bg-white text-teal-deep rounded border border-sea-muted/15 w-fit font-semibold whitespace-nowrap">
                        Вмещает до {selectedTable.capacity} персон
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-1 text-sm text-earth-grey">
                      Служба размещения подберет вам лучший свободный столик
                    </div>
                  )}
                </div>
              </div>
 
              {/* Right Side: Contact & Details Form */}
              <form 
                onSubmit={handleSubmit}
                className="w-full md:w-2/5 p-5 md:p-6 bg-[#fafbfc] flex flex-col justify-between md:overflow-y-auto shrink-0"
                id="booking-form"
              >
                <div>
                  <h3 className="text-lg font-sans text-teal-dark tracking-[0.01em] mb-4 font-bold leading-snug border-b border-sea-muted/10 pb-2">
                    Детали вашего бронирования
                  </h3>

                  {/* Summary Indicators */}
                  <div className="space-y-2.5 mb-6">
                    <div className="flex items-center gap-3 text-earth-dark text-sm bg-white p-2.5 rounded-lg border border-sea-muted/10 shadow-xxs">
                      <Calendar className="w-4 h-4 text-teal-deep shrink-0" />
                      <div>
                        <span className="text-[10px] text-earth-grey block">Дата ужина</span>
                        <span className="font-medium text-teal-dark">{bookingState.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-earth-dark text-sm bg-white p-2.5 rounded-lg border border-sea-muted/10 shadow-xxs">
                      <Clock className="w-4 h-4 text-teal-deep shrink-0" />
                      <div>
                        <span className="text-[10px] text-earth-grey block">Время ужина (закат)</span>
                        <span className="font-medium text-teal-dark">{bookingState.time}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-earth-dark text-sm bg-white p-2.5 rounded-lg border border-sea-muted/10 shadow-xxs">
                      <Users className="w-4 h-4 text-teal-deep shrink-0" />
                      <div>
                        <span className="text-[10px] text-earth-grey block">Количество гостей</span>
                        <span className="font-medium text-teal-dark">{bookingState.guests} персоны</span>
                      </div>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase font-bold text-earth-dark mb-1.5">
                        Ваше имя
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Александр Коваль"
                        className="w-full bg-white border border-sea-muted/20 focus:border-teal-deep focus:ring-1 focus:ring-teal-deep rounded-lg py-2.5 px-3.5 text-teal-dark text-sm focus:outline-none transition-all placeholder:text-earth-grey/85"
                        id="form-name-input"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-bold text-earth-dark mb-1.5">
                        Контактный телефон
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+372 5665 6926"
                        className="w-full bg-white border border-sea-muted/20 focus:border-teal-deep focus:ring-1 focus:ring-teal-deep rounded-lg py-2.5 px-3.5 text-teal-dark text-sm focus:outline-none transition-all placeholder:text-earth-grey/85"
                        id="form-phone-input"
                      />
                    </div>
                  </div>
                </div>

                {/* Submission CTA */}
                <div className="mt-8 pt-4 border-t border-sea-muted/10">
                  <button
                    type="submit"
                    disabled={!selectedTableId}
                    className={`w-full py-3.5 px-4 rounded-lg font-bold text-xs uppercase tracking-wider transition-all duration-500 flex items-center justify-center gap-2 ${
                      selectedTableId
                        ? 'bg-gradient-to-r from-teal-deep via-sea-muted to-teal-dark bg-[size:200%_auto] hover:bg-[right_center] text-white cursor-pointer hover:scale-[1.02] active:scale-[0.98] shadow-sm'
                        : 'bg-sand-cream/40 text-stone-300 border border-stone-200 cursor-not-allowed'
                    }`}
                    id="submit-booking-btn"
                  >
                    <span>Забронировать стол</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5 text-[10px] text-earth-grey justify-center mt-3.5">
                    <Zap className="w-3 h-3 text-teal-deep animate-bounce" />
                    <span>Бронь мгновенно привязывается к вашему номеру</span>
                  </div>
                </div>
              </form>
            </>
          ) : (
            /* Success confirmation screen */
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full p-8 md:p-12 text-center flex flex-col items-center justify-center bg-gradient-to-b from-sand-cream/20 to-white"
              id="booking-success-view"
            >
              <div className="w-16 h-16 bg-sea-light text-teal-deep border border-sea-muted/30 flex items-center justify-center rounded-full mb-6 shadow-sm">
                <CheckCircle2 className="w-10 h-10 animate-[bounce_1s]" />
              </div>

              <h3 className="text-3xl font-serif text-teal-dark mb-2 font-medium">
                Стол успешно забронирован!
              </h3>
              <p className="text-sm text-earth-dark max-w-md mx-auto mb-8 leading-relaxed">
                Уважаемый(-ая) <span className="text-teal-dark font-semibold">{bookingDetails?.customerName}</span>, мы с нетерпением ждем вас в панорамном ресторане <span className="text-teal-deep font-semibold">Meretare</span>.
              </p>

              {/* Booking Summary Card */}
              <div className="w-full max-w-sm bg-white border border-sea-muted/20 rounded-xl p-5 text-left mb-8 space-y-3 shadow-md">
                <div className="flex justify-between border-b border-sea-muted/10 pb-2.5">
                  <span className="text-xs text-earth-grey">Заведение</span>
                  <span className="text-xs text-teal-deep font-bold uppercase tracking-wider">Meretare, Narva-Jõesuu</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-earth-dark">Столик</span>
                  <span className="text-teal-dark font-semibold">{selectedTable?.name} ({selectedTable?.areaDescription})</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-earth-dark">Дата и время</span>
                  <span className="text-teal-dark font-semibold">{bookingDetails?.date} в {bookingDetails?.time}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-earth-dark">Количество гостей</span>
                  <span className="text-teal-dark font-semibold">{bookingDetails?.guests} {bookingDetails?.guests && bookingDetails.guests > 4 ? 'гостей' : 'персоны'}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-mono text-[13px]">
                  <span className="text-earth-dark font-sans">Ваш телефон</span>
                  <span className="text-teal-dark font-semibold">{bookingDetails?.customerPhone}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSuccess(false);
                  setSelectedTableId(undefined);
                  setName('');
                  setPhone('');
                  onClose();
                }}
                 className="px-6 py-2.5 bg-gradient-to-r from-teal-deep via-sea-muted to-teal-dark bg-[size:200%_auto] hover:bg-[right_center] text-white rounded-lg text-xs uppercase tracking-widest font-bold transition-all duration-500 hover:scale-[1.03] active:scale-[0.97] shadow-sm hover:shadow cursor-pointer"
                id="success-dismiss-btn"
              >
                Вернуться на главную
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
