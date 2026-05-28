/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock as ClockIcon, 
  Calendar as CalendarIcon, 
  CalendarCheck,
  Users as UsersIcon, 
  ChevronDown, 
  Waves, 
  Flame, 
  Fish, 
  X, 
  Compass, 
  BookOpen,
  Camera, 
  PartyPopper,
  Instagram,
  Facebook,
  CheckCircle,
  Sparkles,
  Menu,
  Hourglass
} from 'lucide-react';
import TableSelectionModal from './components/TableSelectionModal';
import MenuDrawer from './components/MenuDrawer';
import { ReservationState } from './types';
import { AVAILABLE_DATES, AVAILABLE_TIMES } from './data';
import { motion, AnimatePresence } from 'motion/react';

const heroDesktopVideo = new URL('../HeroSectionVideo-Desktop.mp4', import.meta.url).href;
const heroSecondDesktopVideo = new URL('../HeroSection-SecondVideo.mp4', import.meta.url).href;
const heroMobileVideo = new URL('../HeroSectionVideo-Mobile.mp4', import.meta.url).href;
const desktopHeroVideos = [heroDesktopVideo, heroSecondDesktopVideo];
const HERO_VIDEO_FADE_SECONDS = 2.4;
const HERO_VIDEO_FADE_MS = 2000;

export default function App() {
  // Booking status state
  const [booking, setBooking] = useState<ReservationState>({
    date: AVAILABLE_DATES[0],
    time: '19:30', // Ideal sunset time as in the screenshot
    guests: 2,
    confirmed: false,
  });

  // Modal control states
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeInfoModal, setActiveInfoModal] = useState<'about' | 'events' | 'gallery' | 'contacts' | null>(null);

  // Widget dropdown expansion states
  const [openedDropdown, setOpenedDropdown] = useState<'date' | 'time' | 'guests' | null>(null);
  const [heroOpenedDropdown, setHeroOpenedDropdown] = useState<'date' | 'time' | 'guests' | null>(null);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isCurtainOpen, setIsCurtainOpen] = useState(false);
  const [activeDesktopHeroVideo, setActiveDesktopHeroVideo] = useState(0);
  const desktopVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const desktopVideoFadeTimerRef = useRef<number | undefined>(undefined);
  const isDesktopVideoSwitchingRef = useRef(false);

  const handleBookingConfirm = (finalReservation: ReservationState) => {
    setBooking(finalReservation);
    setIsTableModalOpen(false);
  };

  const toggleMobileNav = () => {
    setIsMobileNavOpen((isOpen) => !isOpen);
  };

  const switchDesktopHeroVideo = (nextIndex: number) => {
    if (isDesktopVideoSwitchingRef.current) return;

    isDesktopVideoSwitchingRef.current = true;
    const nextVideo = desktopVideoRefs.current[nextIndex];
    if (nextVideo) {
      nextVideo.currentTime = 0;
      nextVideo.play().catch(() => undefined);
    }

    setActiveDesktopHeroVideo(nextIndex);

    if (desktopVideoFadeTimerRef.current) {
      window.clearTimeout(desktopVideoFadeTimerRef.current);
    }

    desktopVideoFadeTimerRef.current = window.setTimeout(() => {
      desktopVideoRefs.current.forEach((video, index) => {
        if (!video || index === nextIndex) return;
        video.pause();
        video.currentTime = 0;
      });
      isDesktopVideoSwitchingRef.current = false;
    }, HERO_VIDEO_FADE_MS);
  };

  const handleDesktopHeroTimeUpdate = (index: number, video: HTMLVideoElement) => {
    if (index !== activeDesktopHeroVideo || !Number.isFinite(video.duration)) return;
    if (video.duration - video.currentTime <= HERO_VIDEO_FADE_SECONDS) {
      switchDesktopHeroVideo((index + 1) % desktopHeroVideos.length);
    }
  };

  const handleDesktopHeroEnded = (index: number) => {
    if (index !== activeDesktopHeroVideo) return;
    switchDesktopHeroVideo((index + 1) % desktopHeroVideos.length);
  };

  useEffect(() => {
    let progress = 0;
    let hideTimer: number | undefined;

    setIsLoading(true);
    setIsCurtainOpen(false);
    setLoadingProgress(0);

    const progressTimer = window.setInterval(() => {
      progress = Math.min(progress + 1, 100);
      setLoadingProgress(progress);

      if (progress === 100) {
        window.clearInterval(progressTimer);
        setIsCurtainOpen(true);
        hideTimer = window.setTimeout(() => setIsLoading(false), 1650);
      }
    }, 18);

    return () => {
      window.clearInterval(progressTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    desktopVideoRefs.current[activeDesktopHeroVideo]?.play().catch(() => undefined);
  }, [activeDesktopHeroVideo]);

  useEffect(() => {
    return () => {
      if (desktopVideoFadeTimerRef.current) {
        window.clearTimeout(desktopVideoFadeTimerRef.current);
      }
    };
  }, []);

  // Close opened dropdown when clicking anywhere
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.dropdown-trigger') && !target.closest('.dropdown-menu')) {
        setOpenedDropdown(null);
        setHeroOpenedDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className="relative min-h-screen text-teal-dark font-sans flex flex-col justify-between overflow-x-hidden min-w-[320px] bg-gradient-to-tr from-sand-cream via-sand-pale to-sea-light">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-6 text-teal-dark"
          >
            <motion.div
              initial={{ x: 0 }}
              animate={{
                x: isCurtainOpen ? "-84%" : 0,
                scaleX: isCurtainOpen ? 0.58 : 1,
                skewY: isCurtainOpen ? -3.5 : 0,
                clipPath: isCurtainOpen
                  ? "polygon(0 0, 100% 0, 98.4% 8%, 100% 18%, 97% 31%, 99.4% 44%, 96.4% 57%, 99% 71%, 97.2% 86%, 100% 100%, 0 100%)"
                  : "polygon(0 0, 100% 0, 100% 8%, 100% 18%, 100% 31%, 100% 44%, 100% 57%, 100% 71%, 100% 86%, 100% 100%, 0 100%)",
              }}
              transition={{ duration: 1.65, ease: [0.64, 0, 0.18, 1] }}
              className="loader-curtain-panel loader-curtain-left absolute inset-y-0 left-0 w-[50.5%] origin-left overflow-hidden"
            >
              <div className="loader-curtain-folds" />
              <div className="loader-curtain-hem" />
            </motion.div>

            <motion.div
              initial={{ x: 0 }}
              animate={{
                x: isCurtainOpen ? "84%" : 0,
                scaleX: isCurtainOpen ? 0.58 : 1,
                skewY: isCurtainOpen ? 3.5 : 0,
                clipPath: isCurtainOpen
                  ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 2.8% 86%, 1% 71%, 3.6% 57%, 0.6% 44%, 3.2% 31%, 0% 18%, 1.6% 8%)"
                  : "polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 86%, 0 71%, 0 57%, 0 44%, 0 31%, 0 18%, 0 8%)",
              }}
              transition={{ duration: 1.65, ease: [0.64, 0, 0.18, 1] }}
              className="loader-curtain-panel loader-curtain-right absolute inset-y-0 right-0 w-[50.5%] origin-right overflow-hidden"
            >
              <div className="loader-curtain-folds" />
              <div className="loader-curtain-hem" />
            </motion.div>

            <motion.div
              animate={{ opacity: isCurtainOpen ? 0 : 1 }}
              transition={{ duration: 0.34, ease: "easeOut" }}
              className="loader-curtain-center-softener pointer-events-none absolute inset-y-0 left-1/2 z-[1] w-28 -translate-x-1/2"
            />

            <motion.div
              animate={{ opacity: isCurtainOpen ? 0 : 1, scale: isCurtainOpen ? 0.96 : 1 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="relative z-10 flex w-full max-w-sm flex-col items-center text-center"
            >
              <motion.div
                animate={{ rotate: [0, 0, 180, 180, 360] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-teal-dark/15 bg-white/45 shadow-[0_18px_55px_rgba(122,110,105,0.22)]"
              >
                <Hourglass className="h-10 w-10 text-teal-deep" strokeWidth={1.5} />
              </motion.div>

              <div className="font-serif text-[28px] font-bold tracking-[0.24em] text-teal-dark">
                MERETARE
              </div>

              <div className="mt-6 font-mono text-4xl font-semibold tabular-nums text-teal-dark">
                {loadingProgress}%
              </div>

              <div className="mt-5 h-1.5 w-44 max-w-full overflow-hidden rounded-full bg-transparent">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-teal-deep via-sea-muted to-[#fff4c8] shadow-[0_0_14px_rgba(13,111,122,0.25)]"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* 1. Immersive solid luxury background framing with decorative sandy & marine ambient gradients */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(112,159,165,0.18),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(222,203,191,0.35),transparent_60%)] z-0" />
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-teal-deep/15 to-transparent pointer-events-none" />

      {/* TOP HEADER MENU NAVIGATION - Responsive high-end menu system */}
      <header className="absolute inset-x-0 top-0 w-full z-[60] bg-white/10 px-5 py-2 sm:px-6 md:px-12 lg:py-2.5 border-b border-white/15 backdrop-blur-md">
        <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4">
          
          {/* Logo on Left - characters justified to match the subtitle width perfectly */}
          <div className="flex items-center">
            <div className="brand-lockup text-left cursor-pointer flex flex-col gap-0" onClick={() => window.location.reload()} id="restaurant-logo-main">
              <h1 className="brand-wordmark font-serif leading-none select-none" aria-label="MERETARE">
                {"MERETARE".split("").map((letter, index) => (
                  <span aria-hidden="true" key={`${letter}-${index}`}>{letter}</span>
                ))}
              </h1>
              <span className="brand-subtitle hidden sm:block font-sans uppercase select-none leading-none mt-1">
                ПАНОРАМНЫЙ РЕСТОРАН
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links - hidden on mobile/tablet (below lg) */}
          <nav className="hidden lg:flex items-center justify-center gap-x-6 gap-y-1 text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            {[
              { id: 'about', label: 'О Ресторане' },
              { id: 'menu', label: 'Меню' },
              { id: 'booking', label: 'Бронирование' },
              { id: 'events', label: 'Мероприятия' },
              { id: 'gallery', label: 'Галерея' },
              { id: 'contacts', label: 'Контакты' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'menu') setIsMenuOpen(true);
                  else if (item.id === 'booking') setIsTableModalOpen(true);
                  else setActiveInfoModal(item.id as any);
                }}
                className="hover:text-[#fff4c8] text-white transition-all duration-500 ease-out hover:scale-[1.03] cursor-pointer relative py-1.5 group focus:outline-none shrink-0"
                id={`nav-${item.id}`}
              >
                {item.label}
                <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#fff4c8] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </button>
            ))}
          </nav>

          {/* Desktop Right Header Controls - hidden on mobile/tablet (below lg) */}
          <div className="hidden lg:flex items-center justify-end gap-6 w-auto shrink-0">
            <a 
              href="tel:+37256656926" 
              className="flex items-center gap-2 text-white hover:text-[#fff4c8] text-xs md:text-sm font-semibold tracking-wider transition-all duration-500 ease-out hover:scale-[1.03] active:scale-[0.97] h-8 shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
              id="header-phone-link"
            >
              <Phone className="w-3.5 h-3.5 text-[#fff4c8] animate-pulse" />
              <span className="text-[11px] sm:text-xs md:text-sm whitespace-nowrap">+372 5665 6926</span>
            </a>

            <button 
              onClick={() => setIsTableModalOpen(true)}
              className="px-5 py-2.5 border border-white/50 hover:border-[#fff4c8] text-white hover:text-teal-dark hover:bg-[#fff4c8] rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-700 ease-out hover:scale-[1.03] active:scale-[0.97] pointer-events-auto cursor-pointer focus:outline-none shadow-sm hover:shadow drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
              id="header-book-btn"
            >
              Забронировать стол
            </button>
          </div>

          {/* Mobile Right Controls - visible exclusively on mobile/tablet (below lg) */}
          <div className="flex lg:hidden items-center gap-2.5 sm:gap-4">
            <a 
              href="tel:+37256656926" 
              className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 border border-white/30 text-white hover:text-[#fff4c8] active:scale-[0.95] transition-all"
              id="mobile-phone-call"
              title="+372 5665 6926"
            >
              <Phone className="w-4 h-4 animate-pulse" />
            </a>

            <button
              type="button"
              aria-expanded={isMobileNavOpen}
              aria-controls="mobile-navigation-tray"
              onClick={toggleMobileNav}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  toggleMobileNav();
                }
              }}
              className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-teal-deep text-white hover:bg-teal-dark active:scale-[0.95] transition-all cursor-pointer focus:outline-none shadow-sm"
              id="mobile-nav-toggle"
            >
              {isMobileNavOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile slide-out / slide-down navigation drawer overlay */}
      <AnimatePresence>
        {isMobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden fixed inset-x-3 top-[58px] z-50 max-h-[calc(100svh-74px)] overflow-y-auto rounded-lg border border-white/70 bg-sand-pale/96 px-5 py-5 pb-6 space-y-5 shadow-2xl backdrop-blur-xl"
            id="mobile-navigation-tray"
          >
            <div className="flex flex-col">
              {[
                { id: 'about', label: 'О Ресторане' },
                { id: 'menu', label: 'Меню по категориям' },
                { id: 'booking', label: 'Забронировать СТОЛ' },
                { id: 'events', label: 'Мероприятия и банкеты' },
                { id: 'gallery', label: 'Галерея заведения' },
                { id: 'contacts', label: 'Контакты и часы работы' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setIsMobileNavOpen(false);
                    if (item.id === 'menu') setIsMenuOpen(true);
                    else if (item.id === 'booking') setIsTableModalOpen(true);
                    else setActiveInfoModal(item.id as any);
                  }}
                  className="w-full text-left font-serif text-lg text-teal-dark hover:text-teal-deep font-medium py-3.5 transition-colors border-b border-sea-muted/10 flex items-center justify-between"
                  id={`mobile-nav-link-${item.id}`}
                >
                  <span>{item.label}</span>
                  <span className="text-teal-deep/30 font-sans text-xs">→</span>
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-sea-muted/10 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs text-earth-grey">
                <span className="font-mono">Администратор:</span>
                <a href="tel:+37256656926" className="text-teal-deep font-bold font-mono">+372 5665 6926</a>
              </div>
              <button 
                onClick={() => {
                  setIsMobileNavOpen(false);
                  setIsTableModalOpen(true);
                }}
              className="w-full py-3.5 bg-gradient-to-r from-teal-deep via-sea-muted to-teal-dark bg-[size:200%_auto] text-white text-center rounded-lg text-xs font-bold uppercase tracking-widest shadow-md hover:scale-[1.01] active:scale-[0.98] transition-all duration-700 ease-out"
                id="mobile-nav-action-btn"
              >
                Выбрать стол на карте
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CENTER HERO COPY SECTION */}
      <main className="relative flex-1 flex flex-col justify-center items-center px-4 pt-24 pb-6 md:px-8 lg:pt-24 lg:pb-6 text-center z-20 overflow-hidden min-h-svh">
        {desktopHeroVideos.map((videoSrc, index) => (
          <video
            key={videoSrc}
            ref={(node) => {
              desktopVideoRefs.current[index] = node;
            }}
            className={`absolute inset-0 hidden h-full w-full object-cover transition-opacity duration-[2000ms] ease-in-out md:block ${
              activeDesktopHeroVideo === index ? 'opacity-100' : 'opacity-0'
            }`}
            src={videoSrc}
            autoPlay={index === 0}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            data-hero-desktop-video={index}
            data-active={activeDesktopHeroVideo === index}
            onTimeUpdate={(event) => handleDesktopHeroTimeUpdate(index, event.currentTarget)}
            onEnded={() => handleDesktopHeroEnded(index)}
          />
        ))}
        <video
          className="absolute inset-0 h-full w-full object-cover md:hidden"
          src={heroMobileVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-sand-pale/10 mix-blend-screen pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-sand-pale/10 via-sand-pale/5 to-sand-pale/10 pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center lg:pb-36">
          
          {/* Subtitle frame with matching horizontal thin dash lines */}
          <div className="flex items-center gap-2 sm:gap-4 mb-3">
            <div className="hidden xs:block w-6 sm:w-12 h-[1px] bg-white/55" />
            <span className="font-sans text-[9px] xs:text-[10px] md:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.25em] text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
              Панорамный Ресторан на пляже Нарва-Йыэсуу
            </span>
            <div className="hidden xs:block w-6 sm:w-12 h-[1px] bg-white/55" />
          </div>

          {/* Giant high-end handwritten/serif header */}
          <h2 className="hero-title-glow font-mr-lonely text-[clamp(52px,12.8vw,62px)] sm:text-[78px] md:text-[86px] lg:text-[98px] xl:text-[108px] leading-[1] sm:leading-[1.03] mb-0 select-none">
            Ужин у моря
          </h2>
          <h2 className="hero-title-glow font-mr-lonely text-[clamp(52px,12.8vw,62px)] sm:text-[78px] md:text-[86px] lg:text-[98px] xl:text-[108px] leading-[1] sm:leading-[1.03] mb-0 sm:mb-3 select-none">
            с видом на закат
          </h2>

          {/* Custom calligraphic wave separator with a treble-clef-inspired loop */}
          <div className="flex justify-center mt-0 mb-1 sm:my-4 text-rose-sand" id="wave-separator-decoration">
            <svg width="180" height="24" viewBox="0 0 180 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-28 sm:w-52 h-auto opacity-80">
              <path 
                d="M5 12C28 12 36 3 55 12C74 21 82 3 101 12C112 17 116 17 120 13C124 9 122 3 116 3C109 3 107 15 118 19C128 22 139 12 175 12" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
              <circle cx="118" cy="11" r="1.5" fill="currentColor" />
              <circle cx="130" cy="7" r="1" fill="currentColor" />
            </svg>
          </div>

          {/* Body Paragraph copy */}
          <p className="max-w-xl text-white text-sm sm:text-base leading-relaxed tracking-wide mb-4 lg:mb-6 font-sans font-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
            Meretare — европейская кухня, свежая рыба и морепродукты, <br className="hidden sm:inline" />
            уютный камин и панорамные окна с видом на Финский залив.
          </p>

          {/* Responsive Hero Control actions / CTA booking form depending on device */}
          <div className="w-full flex flex-col items-center">
            
            {/* Desktop and Tablet Action buttons (lg:flex, hidden below lg) */}
            <div className="hidden lg:flex flex-row items-center gap-4 mb-8">
              <button 
                onClick={() => setIsTableModalOpen(true)}
                className="px-10 py-4 bg-gradient-to-r from-teal-deep/90 via-sea-muted/90 to-teal-dark/90 bg-[size:200%_auto] hover:bg-[right_center] text-white font-bold text-sm uppercase tracking-[0.16em] rounded-md border border-white/20 backdrop-blur-md transition-all duration-700 ease-out hover:scale-[1.03] hover:shadow-xl hover:border-white/35 active:scale-[0.97] cursor-pointer shadow-md focus:outline-none flex items-center justify-center gap-2.5"
                id="hero-book-btn"
              >
                <CalendarCheck className="w-4.5 h-4.5 shrink-0" />
                Забронировать стол
              </button>

              <button 
                onClick={() => setIsMenuOpen(true)}
                className="px-10 py-4 border border-white/55 bg-white/10 text-white hover:text-teal-dark hover:bg-[#fff4c8]/90 font-bold text-sm uppercase tracking-[0.16em] rounded-md backdrop-blur-md transition-all duration-700 ease-out hover:scale-[1.03] hover:shadow-xl active:scale-[0.97] cursor-pointer focus:outline-none shadow-sm drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] flex items-center justify-center gap-2.5"
                id="hero-menu-btn"
              >
                <BookOpen className="w-4.5 h-4.5 shrink-0" />
                Смотреть меню
              </button>
            </div>

            {/* Integrated secondary "Menu" trigger right beneath the main card for quick look - on top for mobile */}
            <button 
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="w-full max-w-md py-3.5 border border-white/65 bg-white/12 text-white hover:text-teal-dark hover:bg-[#fff4c8]/90 hover:border-[#fff4c8] font-bold text-xs uppercase tracking-[0.16em] rounded-lg backdrop-blur-md backdrop-saturate-150 transition-all duration-700 ease-out cursor-pointer lg:hidden flex items-center justify-center gap-2 mb-4 focus:outline-none shadow-sm drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]"
              id="hero-mobile-menu-btn"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Смотреть меню</span>
            </button>

            {/* Mobile / Tablet CTA Booking Form (lg:hidden) - Torn Page Parchment Design */}
            <div className="filter drop-shadow-[0_15px_30px_rgba(8,61,68,0.16)] w-full max-w-md mb-4 lg:hidden">
              <div 
                className="relative w-full rounded-lg border border-white/45 bg-sand-pale/94 p-4 flex flex-col gap-3 overflow-visible shadow-[0_12px_30px_rgba(5,34,38,0.16)] backdrop-blur-md"
                id="hero-mobile-booking-widget"
              >
                {/* Background sea compass decoration */}
                <div className="hidden absolute -top-3 -right-3 opacity-[0.08] pointer-events-none select-none">
                  <Compass className="w-28 h-28 text-teal-dark rotate-12" />
                </div>

                {/* Dotted path of sea route */}
                <svg className="hidden absolute inset-0 w-full h-full pointer-events-none opacity-[0.14]" xmlns="http://www.w3.org/2000/svg">
                  <path d="M30,35 Q100,20 160,80 T320,60" fill="none" stroke="#0d6f7a" strokeWidth="2.2" strokeDasharray="5,6" strokeLinecap="round" />
                  <path d="M320,60 C260,180 340,240 180,360" fill="none" stroke="#0d6f7a" strokeWidth="2.2" strokeDasharray="5,6" strokeLinecap="round" />
                </svg>

                <div className="text-left border-b border-sea-muted/20 pb-3 relative z-10">
                  <h5 className="font-sans font-bold text-[16px] text-teal-dark uppercase tracking-[0.08em] leading-tight flex items-center gap-2.5">
                    <CalendarCheck className="w-5 h-5 text-teal-deep shrink-0" strokeWidth={2.2} />
                    <span>Забронировать стол</span>
                  </h5>
                  <p className="text-[11px] text-earth-dark/95 font-medium mt-2 leading-snug">
                    Дата, время и гости для выбора столика на карте.
                  </p>
                </div>

                {/* Selection Options Flow */}
                <div className="flex flex-col gap-2.5 relative z-10">
                  
                  {/* Date Selection */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setHeroOpenedDropdown(heroOpenedDropdown === 'date' ? null : 'date')}
                      className="dropdown-trigger w-full bg-white/72 hover:bg-white/90 border border-sea-muted/25 hover:border-teal-deep rounded-lg py-3 px-4 flex items-center justify-between text-sm text-teal-dark transition-all focus:outline-none cursor-pointer shadow-sm"
                      id="hero-widget-date-btn"
                    >
                      <div className="flex items-center gap-2.5">
                        <CalendarIcon className="w-4 h-4 text-teal-deep shrink-0" />
                        <span className="font-medium truncate">{booking.date}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-earth-dark transition-transform ${heroOpenedDropdown === 'date' ? 'rotate-180 text-teal-deep' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {heroOpenedDropdown === 'date' && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="dropdown-menu relative mt-1.5 bg-[#faf6f1] border border-sea-muted/20 rounded-lg shadow-xl z-20 overflow-hidden divide-y divide-sea-muted/10 max-h-44 overflow-y-auto"
                        >
                          {AVAILABLE_DATES.map((d) => (
                            <button
                              key={d}
                              type="button"
                              onClick={() => {
                                setBooking({ ...booking, date: d });
                                setHeroOpenedDropdown(null);
                              }}
                              className={`w-full text-left py-3 px-4 text-xs text-teal-dark hover:bg-sea-light transition-colors flex items-center justify-between ${
                                booking.date === d ? 'bg-sea-light/80 text-teal-deep font-semibold' : ''
                              }`}
                            >
                              <span>{d}</span>
                              {booking.date === d && <CheckCircle className="w-3.5 h-3.5 text-teal-deep" />}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Time Selection */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setHeroOpenedDropdown(heroOpenedDropdown === 'time' ? null : 'time')}
                      className="dropdown-trigger w-full bg-white/72 hover:bg-white/90 border border-sea-muted/25 hover:border-teal-deep rounded-lg py-3 px-4 flex items-center justify-between text-sm text-teal-dark transition-all focus:outline-none cursor-pointer shadow-sm"
                      id="hero-widget-time-btn"
                    >
                      <div className="flex items-center gap-2.5">
                        <ClockIcon className="w-4 h-4 text-teal-deep shrink-0" />
                        <span className="font-mono font-medium truncate">{booking.time}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-earth-dark transition-transform ${heroOpenedDropdown === 'time' ? 'rotate-180 text-teal-deep' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {heroOpenedDropdown === 'time' && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="dropdown-menu relative mt-1.5 bg-[#faf6f1] border border-sea-muted/20 rounded-lg shadow-xl z-20 overflow-hidden divide-y divide-sea-muted/10 max-h-44 overflow-y-auto"
                        >
                          {AVAILABLE_TIMES.map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => {
                                setBooking({ ...booking, time: t });
                                setHeroOpenedDropdown(null);
                              }}
                              className={`w-full text-left py-3 px-4 text-xs text-teal-dark hover:bg-sea-light transition-colors flex items-center justify-between ${
                                booking.time === t ? 'bg-sea-light/80 text-teal-deep font-semibold' : ''
                              }`}
                            >
                              <span className="font-mono">{t}</span>
                              {booking.time === t && (
                                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[#faf6f1] bg-teal-deep px-1.5 rounded flex items-center gap-0.5">
                                  {t === '19:30' || t === '20:30' ? 'Закат' : 'Слот'}
                                </span>
                              )}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Guests count selection */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setHeroOpenedDropdown(heroOpenedDropdown === 'guests' ? null : 'guests')}
                      className="dropdown-trigger w-full bg-white/72 hover:bg-white/90 border border-sea-muted/25 hover:border-teal-deep rounded-lg py-3 px-4 flex items-center justify-between text-sm text-teal-dark transition-all focus:outline-none cursor-pointer shadow-sm"
                      id="hero-widget-guests-btn"
                    >
                      <div className="flex items-center gap-2.5">
                        <UsersIcon className="w-4 h-4 text-teal-deep shrink-0" />
                        <span className="font-medium truncate">{booking.guests} {booking.guests > 4 ? 'гостей' : booking.guests > 1 ? 'гостя' : 'гость'}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-earth-dark transition-transform ${heroOpenedDropdown === 'guests' ? 'rotate-180 text-teal-deep' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {heroOpenedDropdown === 'guests' && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="dropdown-menu relative mt-1.5 bg-[#faf6f1] border border-sea-muted/20 rounded-lg shadow-xl z-20 overflow-hidden divide-y divide-sea-muted/10 max-h-44 overflow-y-auto"
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => {
                                setBooking({ ...booking, guests: num });
                                setHeroOpenedDropdown(null);
                              }}
                              className={`w-full text-left py-3 px-4 text-xs text-teal-dark hover:bg-sea-light transition-colors flex items-center justify-between ${
                                booking.guests === num ? 'bg-sea-light/80 text-teal-deep font-semibold' : ''
                              }`}
                            >
                              <span>{num} {num > 4 ? 'гостей' : num > 1 ? 'гостя' : 'гость'}</span>
                              {booking.guests === num && <CheckCircle className="w-3.5 h-3.5 text-teal-deep" />}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

                {/* Submit CTA - Brand Palette Solid */}
                <button 
                  type="button"
                  onClick={() => setIsTableModalOpen(true)}
                  className="w-full bg-gradient-to-r from-teal-deep to-teal-dark hover:from-teal-dark hover:to-teal-deep text-white font-bold py-3.5 rounded-lg text-xs uppercase tracking-[0.16em] mt-1 transition-all duration-700 ease-out hover:scale-[1.02] active:scale-[0.97] shadow-md hover:shadow-lg focus:outline-none flex items-center justify-center gap-2 cursor-pointer relative z-10"
                  id="hero-widget-select-table-btn"
                >
                  <span>Выбрать столик</span>
                  <ChevronDown className="w-4 h-4 shrink-0 -rotate-90" />
                </button>

                <div className="flex items-center justify-center gap-2 text-earth-dark text-[11px] font-sans mt-0.5 relative z-10">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-deep shrink-0" />
                  <span>Бесплатное бронирование • подтверждение 2 мин</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto flex flex-col items-center px-0 lg:absolute lg:inset-x-0 lg:bottom-6 lg:px-8">
          
          {/* FLOATING BOOKING WIDGET - Torn Page Parchment (Desktop/Tablet) */}
          <div className="filter drop-shadow-[0_15px_35px_rgba(8,61,68,0.14)] w-full max-w-[1360px] mt-4 mb-3 hidden lg:block">
            <div 
              className="relative w-full p-4 lg:p-5 flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6 overflow-visible"
              id="floating-booking-widget"
            >
              <div className="absolute inset-0 torn-paper bg-[#f4eae1] pointer-events-none" />
              {/* Background marine compass decoration */}
              <div className="absolute -top-4 -right-4 opacity-[0.08] pointer-events-none select-none">
                <Compass className="w-32 h-32 text-teal-dark rotate-[15deg]" />
              </div>

              {/* Dotted path of sea route */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.14]" xmlns="http://www.w3.org/2000/svg">
                <path d="M50,30 Q300,5 600,40 T1200,20" fill="none" stroke="#0d6f7a" strokeWidth="1.8" strokeDasharray="5,6" />
              </svg>

              {/* Widget Left side - Promo block */}
              <div className="flex items-center gap-3.5 w-full lg:w-auto pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r border-sea-muted/20 lg:pr-8 relative z-10">
                <div className="w-12 h-12 rounded-full bg-sea-light/80 border border-sea-muted/30 flex flex-col items-center justify-center text-teal-deep shrink-0">
                  <CalendarCheck className="w-6 h-6" />
                </div>

                <div className="text-left">
                  <h5 className="font-serif font-bold text-xs sm:text-[13px] lg:text-sm text-teal-dark uppercase tracking-widest leading-snug">
                    Забронируйте ваш стол
                  </h5>
                  <p className="text-xs text-earth-dark/95 font-light mt-1 leading-snug">
                    Панорамный вид и закат на Финском заливе
                  </p>
                </div>
              </div>

              {/* Selection Form Options Area */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full lg:flex-1 lg:max-w-4xl relative z-10">
                
                {/* Date Select Panel Dropdown Option */}
                <div className="relative">
                  <button
                    onClick={() => setOpenedDropdown(openedDropdown === 'date' ? null : 'date')}
                    className="dropdown-trigger w-full bg-[#faf6f1]/90 hover:bg-[#faf6f1] border border-sea-muted/30 hover:border-teal-deep rounded-lg py-3 px-4 flex items-center justify-between text-sm text-teal-dark transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] focus:outline-none cursor-pointer shadow-sm"
                    id="widget-date-btn"
                  >
                    <div className="flex items-center gap-2.5">
                      <CalendarIcon className="w-4 h-4 text-teal-deep shrink-0" />
                      <span className="font-medium truncate">{booking.date}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-earth-dark transition-transform ${openedDropdown === 'date' ? 'rotate-180 text-teal-deep' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {openedDropdown === 'date' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="dropdown-menu absolute bottom-full left-0 right-0 mb-3.5 bg-[#faf6f1] border border-sea-muted/20 rounded-lg shadow-xl z-50 overflow-hidden divide-y divide-sea-muted/10 max-h-48 overflow-y-auto"
                      >
                        {AVAILABLE_DATES.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => {
                              setBooking({ ...booking, date: d });
                              setOpenedDropdown(null);
                            }}
                            className={`w-full text-left py-3 sm:py-2.5 px-4 text-xs sm:text-sm text-teal-dark hover:bg-sea-light transition-colors flex items-center justify-between ${
                              booking.date === d ? 'bg-sea-light/80 text-teal-deep font-semibold' : ''
                            }`}
                          >
                            <span>{d}</span>
                            {booking.date === d && <CheckCircle className="w-3.5 h-3.5 text-teal-deep" />}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Time Select Panel Dropdown Option */}
                <div className="relative">
                  <button
                    onClick={() => setOpenedDropdown(openedDropdown === 'time' ? null : 'time')}
                    className="dropdown-trigger w-full bg-[#faf6f1]/90 hover:bg-[#faf6f1] border border-sea-muted/30 hover:border-teal-deep rounded-lg py-3 px-4 flex items-center justify-between text-sm text-teal-dark transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] focus:outline-none cursor-pointer shadow-sm"
                    id="widget-time-btn"
                  >
                    <div className="flex items-center gap-2.5">
                      <ClockIcon className="w-4 h-4 text-teal-deep shrink-0" />
                      <span className="font-mono font-medium truncate">{booking.time}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-earth-dark transition-transform ${openedDropdown === 'time' ? 'rotate-180 text-teal-deep' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {openedDropdown === 'time' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="dropdown-menu absolute bottom-full left-0 right-0 mb-3.5 bg-[#faf6f1] border border-sea-muted/20 rounded-lg shadow-xl z-50 overflow-hidden divide-y divide-sea-muted/10 max-h-48 overflow-y-auto"
                      >
                        {AVAILABLE_TIMES.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setBooking({ ...booking, time: t });
                              setOpenedDropdown(null);
                            }}
                            className={`w-full text-left py-3 sm:py-2.5 px-4 text-xs sm:text-sm text-teal-dark hover:bg-sea-light transition-colors flex items-center justify-between ${
                              booking.time === t ? 'bg-sea-light/80 text-teal-deep font-semibold' : ''
                            }`}
                          >
                            <span className="font-mono">{t}</span>
                            {booking.time === t && (
                              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[#faf6f1] bg-teal-deep px-1.5 rounded flex items-center gap-0.5">
                                {t === '19:30' || t === '20:30' ? 'Закат' : 'Слот'}
                              </span>
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Guest Quantities Selector Option */}
                <div className="relative">
                  <button
                    onClick={() => setOpenedDropdown(openedDropdown === 'guests' ? null : 'guests')}
                    className="dropdown-trigger w-full bg-[#faf6f1]/90 hover:bg-[#faf6f1] border border-sea-muted/30 hover:border-teal-deep rounded-lg py-3 px-4 flex items-center justify-between text-sm text-teal-dark transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] focus:outline-none cursor-pointer shadow-sm"
                    id="widget-guests-btn"
                  >
                    <div className="flex items-center gap-2.5">
                      <UsersIcon className="w-4 h-4 text-teal-deep shrink-0" />
                      <span className="font-medium truncate">{booking.guests} {booking.guests > 4 ? 'гостей' : booking.guests > 1 ? 'гостя' : 'гость'}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-earth-dark transition-transform ${openedDropdown === 'guests' ? 'rotate-180 text-teal-deep' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {openedDropdown === 'guests' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="dropdown-menu absolute bottom-full left-0 right-0 mb-3.5 bg-[#faf6f1] border border-sea-muted/20 rounded-lg shadow-xl z-50 overflow-hidden divide-y divide-sea-muted/10"
                      >
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => {
                              setBooking({ ...booking, guests: num });
                              setOpenedDropdown(null);
                            }}
                            className={`w-full text-left py-3 sm:py-2.5 px-4 text-xs sm:text-sm text-teal-dark hover:bg-sea-light transition-colors flex items-center justify-between ${
                              booking.guests === num ? 'bg-sea-light/80 text-teal-deep font-semibold' : ''
                            }`}
                          >
                            <span>{num} {num > 4 ? 'гостей' : num > 1 ? 'гостя' : 'гость'}</span>
                            {booking.guests === num && <CheckCircle className="w-3.5 h-3.5 text-teal-deep" />}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>

              {/* Solid call-to-action choose table button - Site Brand Style */}
              <div className="w-full lg:w-auto relative z-10">
                <button 
                  onClick={() => setIsTableModalOpen(true)}
                  className="w-full lg:w-auto bg-gradient-to-r from-teal-deep via-sea-muted to-teal-dark bg-[size:200%_auto] hover:bg-[right_center] text-white font-bold px-8 py-4 rounded-xl text-sm uppercase tracking-wider transition-[background-position,box-shadow,transform,border-color,opacity] duration-700 ease-out hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.97] pointer-events-auto cursor-pointer flex items-center justify-center gap-2 focus:outline-none shadow-md hover:shadow-xl border border-transparent hover:border-white/25"
                  id="widget-select-table-btn"
                >
                  <span>Выбрать стол</span>
                  <ChevronDown className="w-4 h-4 shrink-0 -rotate-90" />
                </button>
              </div>

            </div>
          </div>

          {/* Under-widget verification label */}
          <div className="hidden lg:flex items-center gap-2.5 text-white text-sm font-sans font-medium transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
            <CheckCircle className="w-4 h-4 text-white fill-white/10 shrink-0" />
            <span>Бесплатное бронирование  •  Подтверждение за 2 минуты</span>
          </div>

        </div>
      </main>

      <footer className="relative w-full z-30 px-6 md:px-12 pb-8 pt-3 bg-transparent">
        <div className="max-w-[1440px] w-full mx-auto flex flex-col items-center">

          {/* Bottom social handles & copyrights using marine colors */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 text-earth-grey text-[11px] font-mono select-none">
            <span>© {new Date().getFullYear()} RECONCILED CLONE PROJECT - NARVA-JÕESUU, ESTONIA</span>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-teal-deep/25" />
            <div className="flex items-center gap-4">
              <a href="#instagram" className="hover:text-teal-deep transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#facebook" className="hover:text-teal-deep transition-colors"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>

        </div>
      </footer>

      {/* 3. CORE SUBCOMPONENT DRAWERS & MODALS DRAWER ENGINE */}
      
      {/* 3.1 Interactive Floor Selector Modal */}
      <AnimatePresence>
        {isTableModalOpen && (
          <TableSelectionModal
            isOpen={isTableModalOpen}
            onClose={() => setIsTableModalOpen(false)}
            bookingState={booking}
            onConfirm={handleBookingConfirm}
          />
        )}
      </AnimatePresence>

      {/* 3.2 Premium Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <MenuDrawer
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* 3.3 Dynamic Overlay Info modals for about / events / gallery / contacts */}
      <AnimatePresence>
        {activeInfoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="info-overlay-backdrop">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-teal-dark/45 backdrop-blur-md" 
              onClick={() => setActiveInfoModal(null)}
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white border border-sea-muted/20 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh] md:max-h-[85vh]"
              id="info-overlay-box"
            >
              {/* Info Modal Close button */}
              <button 
                onClick={() => setActiveInfoModal(null)}
                className="absolute top-4 right-4 text-earth-dark hover:text-teal-dark bg-sea-light hover:bg-[#cae6e9] p-2 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 z-20 focus:outline-none cursor-pointer shadow-sm"
                id="close-info-btn"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="p-5 sm:p-6 border-b border-sea-muted/10 bg-gradient-to-r from-sand-cream/20 to-sea-light flex items-center gap-3 pr-12">
                {activeInfoModal === 'about' && <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-teal-deep shrink-0" />}
                {activeInfoModal === 'events' && <PartyPopper className="w-5 h-5 sm:w-6 sm:h-6 text-teal-deep shrink-0" />}
                {activeInfoModal === 'gallery' && <Camera className="w-5 h-5 sm:w-6 sm:h-6 text-teal-deep shrink-0" />}
                {activeInfoModal === 'contacts' && <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-teal-deep shrink-0" />}
                
                <h3 className="text-xl sm:text-2xl font-sans text-teal-dark tracking-[0.01em] font-bold leading-snug">
                  {activeInfoModal === 'about' && 'О Ресторане Meretare'}
                  {activeInfoModal === 'events' && 'Мероприятия и Торжества'}
                  {activeInfoModal === 'gallery' && 'Галерея интерьера ресторана'}
                  {activeInfoModal === 'contacts' && 'Контакты ресторана Meretare'}
                </h3>
              </div>

              {/* Dynamic scrollable body depending on tab */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-sm leading-relaxed text-earth-dark/95">
                {activeInfoModal === 'about' && (
                  <div className="space-y-4">
                    <p className="text-teal-dark">
                      Панорамный ресторан <strong className="text-teal-deep font-semibold">Meretare</strong> расположен прямо на величественном золотом песчаном пляже знаменитого курортного города Нарва-Йыэсуу в Эстонии. Овеянный морским бризом и вдохновленный богатыми дарами Балтийского бассейна, наш ресторан предлагает совершенный симбиоз изысканной европейской гастрономии, свежей рыбы и местных экологичных деликатесов.
                    </p>
                    <p>
                      Внутри заведения царит атмосфера деликатного балтийского уюта: величественный камин согревает гостей в холодные зимние вечера, в то время как панорамное остекление высотой во всю стену дарит незабываемые виды на бескрайние просторы Финского залива и живописные северные закаты.
                    </p>
                    <div className="p-3 bg-gradient-to-r from-sand-pale to-rose-light/40 border border-rose-sand/35 rounded-lg text-xs flex items-start gap-2 text-earth-dark mt-2">
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-teal-deep" />
                      <span>
                        Рекомендация шефа: Приходите к нам за 30 минут до официального захода солнца. Наш романтический столик у окна с лучшим обзором пляжа подарит вам незабываемые впечатления.
                      </span>
                    </div>
                  </div>
                )}

                {activeInfoModal === 'events' && (
                  <div className="space-y-4">
                    <div className="flex flex-col items-center justify-center p-8 bg-white border border-sea-muted/15 rounded-xl text-center space-y-4 my-2">
                      <div className="w-12 h-12 bg-sand-cream rounded-full flex items-center justify-center text-teal-deep">
                        <Compass className="w-6 h-6 animate-[spin_12s_linear_infinite]" />
                      </div>
                      <div className="space-y-2 max-w-md">
                        <span className="text-[10px] font-mono font-bold text-teal-deep uppercase tracking-widest block">Организация торжеств</span>
                        <h4 className="text-xl font-serif text-teal-dark font-medium">Раздел находится в разработке</h4>
                        <p className="text-xs sm:text-sm text-earth-dark/90 leading-relaxed font-sans">
                          Мы обновляем банкетные пакеты для проведения свадеб, юбилеев и корпоративных вечеров на золотом берегу Финского залива. Новые спецпредложения будут опубликованы в ближайшее время.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeInfoModal === 'gallery' && (
                  <div className="space-y-4" id="gallery-grid">
                    <div className="flex flex-col items-center justify-center p-8 bg-white border border-sea-muted/15 rounded-xl text-center space-y-4 my-2">
                      <div className="w-12 h-12 bg-sand-cream rounded-full flex items-center justify-center text-teal-deep">
                        <Compass className="w-6 h-6 animate-[spin_12s_linear_infinite]" />
                      </div>
                      <div className="space-y-2 max-w-md">
                        <span className="text-[10px] font-mono font-bold text-teal-deep uppercase tracking-widest block">Интерьер и Виды</span>
                        <h4 className="text-xl font-serif text-teal-dark font-medium">Раздел находится в разработке</h4>
                        <p className="text-xs sm:text-sm text-earth-dark/90 leading-relaxed font-sans">
                          Мы готовим профессиональную фотосессию нашего обновленного каминного зала, панорамных окон во всю стену и авторской подачи блюд. Скоро здесь появится фотогалерея высокого разрешения.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeInfoModal === 'contacts' && (
                  <div className="space-y-4">
                    <div className="flex flex-col items-center justify-center p-8 bg-white border border-sea-muted/15 rounded-xl text-center space-y-4 my-2">
                      <div className="w-12 h-12 bg-sand-cream rounded-full flex items-center justify-center text-teal-deep">
                        <Compass className="w-6 h-6 animate-[spin_12s_linear_infinite]" />
                      </div>
                      <div className="space-y-2 max-w-md">
                        <span className="text-[10px] font-mono font-bold text-teal-deep uppercase tracking-widest block">Служба Поддержки</span>
                        <h4 className="text-xl font-serif text-teal-dark font-medium">Раздел находится в разработке</h4>
                        <p className="text-xs sm:text-sm text-earth-dark/90 leading-relaxed font-sans">
                          Интерактивная 3D карта проезда и форма онлайн-консультаций находятся на стадии сборки. Вы можете связаться с администратором напрямую по актуальным контактам ниже.
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 border-t border-sea-muted/10 pt-4">
                      
                      <div className="space-y-3">
                        <div className="flex items-start gap-2.5 text-sm">
                          <MapPin className="w-4 h-4 text-teal-deep shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs text-earth-grey block uppercase font-bold font-mono">Адрес заведения</span>
                            <span className="text-teal-dark">Aia block, Vabaduse puiestee, Narva-Jõesuu, Estonia</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5 text-sm">
                          <Phone className="w-4 h-4 text-teal-deep shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs text-earth-grey block uppercase font-bold font-mono">Телефон бронирования</span>
                            <span className="text-teal-dark font-mono">+372 5665 6926</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-start gap-2.5 text-sm">
                          <ClockIcon className="w-4 h-4 text-teal-deep shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs text-earth-grey block uppercase font-bold font-mono">Часы работы</span>
                            <span className="text-teal-dark">Воскресенье – Четверг: 12:00 – 22:00</span>
                            <span className="text-teal-dark block">Пятница – Суббота: 12:00 – 23:00</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5 text-sm">
                          <CheckCircle className="w-4 h-4 text-teal-deep shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs text-earth-grey block uppercase font-bold font-mono">Парковка</span>
                            <span className="text-teal-dark">Бесплатная парковка со шлагбаумом для клиентов заведения</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>

              {/* Footer button */}
              <div className="p-4 bg-gradient-to-r from-sand-cream/15 to-sea-light border-t border-sea-muted/10 text-right">
                <button 
                  onClick={() => {
                    setActiveInfoModal(null);
                    setIsTableModalOpen(true);
                  }}
                  className="px-6 py-2.5 bg-gradient-to-r from-teal-deep via-sea-muted to-teal-dark bg-[size:200%_auto] hover:bg-[right_center] text-white rounded-lg text-xs uppercase tracking-wider font-bold transition-all duration-500 hover:scale-[1.03] active:scale-[0.97] shadow-sm hover:shadow cursor-pointer"
                  id="info-modal-cta-btn"
                >
                  Забронировать стол к закату
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
