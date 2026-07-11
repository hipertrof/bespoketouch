/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Sparkles,
  User,
  Activity,
  Heart,
  Droplet,
  Flame,
  Volume2,
  Lock,
  Unlock,
  ChevronRight,
  ChevronLeft,
  Check,
  AlertTriangle,
  FileText,
  Calendar,
  Layers,
  Thermometer,
  Disc,
  MessageSquareOff,
  Compass,
  CornerDownRight,
  HeartCrack,
  CheckCircle,
  HelpCircle,
  Clock,
  Eye,
  RotateCcw
} from "lucide-react";
import {
  BodyZoneId,
  ZoneState,
  GuestState,
  MASSAGE_STYLES,
  AROMATHERAPY_OILS,
  WELLNESS_GOALS,
  BODY_ZONES,
  MassageStyle,
  AromatherapyOil
} from "./types";
import BodyMap from "./components/BodyMap";
import Sidebar from "./components/Sidebar";
import { motion, AnimatePresence } from "motion/react";

const INITIAL_GUEST_STATE: GuestState = {
  name: "",
  selectedMassageId: "balijski",
  zoneStates: {
    head_front: "standard",
    neck_back: "standard",
    shoulders_front: "standard",
    shoulders_back: "standard",
    upper_back: "standard",
    lower_back: "standard",
    chest: "standard",
    abdomen: "standard",
    arms_front: "standard",
    arms_back: "standard",
    hands: "standard",
    glutes: "standard",
    thighs_front: "standard",
    thighs_back: "standard",
    calves: "standard",
    feet: "standard",
  },
  pressure: "sredni",
  oilId: "lawenda",
  heating: true,
  pillow: "ultra_soft",
  music: "ambient",
  communication: "silence",
  wellnessGoals: ["stress"],
  gender: "woman",
};

export default function App() {
  const [guest, setGuest] = useState<GuestState>(INITIAL_GUEST_STATE);
  const [currentStep, setCurrentStep] = useState<number>(0); // Step 0 is Welcome / Selection
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isMasseurDashboard, setIsMasseurDashboard] = useState<boolean>(false);
  const [customNotes, setCustomNotes] = useState<string>("");

  // Helper to update specific zone states
  const handleZoneStateChange = (zoneId: BodyZoneId, state: ZoneState) => {
    setGuest((prev) => ({
      ...prev,
      zoneStates: {
        ...prev.zoneStates,
        [zoneId]: state,
      },
    }));
  };

  // Steps Navigation
  const goToStep = (stepId: number) => {
    if (stepId === 0) {
      setCurrentStep(0);
      return;
    }
    // Prevent skipping ahead if name is empty
    if (!guest.name.trim()) {
      alert("Prosimy o podanie swojego imienia na początku.");
      setCurrentStep(0);
      return;
    }
    setCurrentStep(stepId);
  };

  const handleNextStep = () => {
    if (currentStep === 0) {
      if (!guest.name.trim()) {
        alert("Wprowadź swoje imię, aby rozpocząć personalizację.");
        return;
      }
      setCompletedSteps([]);
      setCurrentStep(1);
    } else {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handlePrevStep = () => {
    if (currentStep === 1) {
      setCurrentStep(0);
    } else if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleResetSession = () => {
    setGuest(INITIAL_GUEST_STATE);
    setCustomNotes("");
    setCompletedSteps([]);
    setCurrentStep(0);
    setIsMasseurDashboard(false);
  };

  const selectedMassage = MASSAGE_STYLES.find((m) => m.id === guest.selectedMassageId) || MASSAGE_STYLES[0];
  const selectedOil = AROMATHERAPY_OILS.find((o) => o.id === guest.oilId) || AROMATHERAPY_OILS[0];

  return (
    <div className="min-h-screen bg-brand-cream text-brand-charcoal font-sans selection:bg-brand-clay/30 overflow-x-hidden antialiased flex flex-col">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-brand-cream/95 backdrop-blur-md border-b border-brand-sand px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-brand-clay/10 flex items-center justify-center text-brand-clay">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="font-sans text-base font-medium tracking-widest uppercase">BespokeTouch</span>
            <span className="hidden sm:inline-block text-[9px] uppercase tracking-widest font-medium ml-3 text-brand-charcoal/40 border-l border-brand-sand pl-3">
              LUKSUSOWE SPA DOŚWIADCZENIE
            </span>
          </div>
        </div>

        {/* Progress Tracker in Header */}
        {currentStep > 0 && !isMasseurDashboard && (
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-[9px] uppercase tracking-widest font-medium text-brand-charcoal/40">Krok {currentStep} z 3</span>
              <span className="text-[10px] uppercase tracking-widest font-medium text-brand-clay">
                {currentStep === 1 && "Obszary Pracy"}
                {currentStep === 2 && "Personalizacja Preferencji"}
                {currentStep === 3 && "Podsumowanie"}
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-24 sm:w-32 h-1.5 bg-brand-sand/40 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-clay transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Quick Reset for Desk Admin / Dev demo */}
        <div className="flex items-center gap-2">
          {isMasseurDashboard ? (
            <span className="px-3 py-1 rounded-full bg-brand-rose/10 text-brand-rose text-[10px] font-bold uppercase tracking-wider">
              Tryb Terapeuty
            </span>
          ) : (
            currentStep > 0 && (
              <button
                id="header-reset-btn"
                onClick={handleResetSession}
                className="text-brand-charcoal/40 hover:text-brand-charcoal text-xs flex items-center gap-1.5 px-2 py-1 rounded hover:bg-brand-oatmeal transition-colors"
                title="Wyczyść i zacznij od nowa"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Resetuj</span>
              </button>
            )
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          
          {/* MASSEUR DASHBOARD VIEW */}
          {isMasseurDashboard ? (
            <motion.div
              key="masseur-dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex-1 bg-brand-cream p-4 lg:p-6 flex flex-col justify-between"
            >
              <div>
                {/* 3-Second Glance Header matching Image 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-3 border-b border-brand-sand/60 mb-4 items-center">
                  <div className="bg-white/80 border border-brand-sand py-2 px-4 rounded-xl flex flex-col justify-center shadow-xs">
                    <span className="text-[8px] uppercase tracking-widest font-medium text-brand-charcoal/40">GOŚĆ</span>
                    <span className="text-sm font-sans font-semibold text-brand-charcoal">{guest.name}</span>
                  </div>
                  <div className="bg-white/80 border border-brand-sand py-2 px-4 rounded-xl flex flex-col justify-center shadow-xs">
                    <span className="text-[8px] uppercase tracking-widest font-medium text-brand-charcoal/40">ZABIEG</span>
                    <span className="text-sm font-semibold text-brand-clay">{selectedMassage.name}</span>
                  </div>
                </div>

                {/* Dashboard layout - split columns on desktop, stacked on mobile */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  
                  {/* Left Column: Silhouette Maps */}
                  <div className="lg:col-span-5 flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-[10px] uppercase tracking-widest font-bold text-brand-charcoal/60 border-b border-brand-clay/60 pb-1">
                        STREFY CIAŁA
                      </h3>
                    </div>

                    <div className="bg-white p-3.5 rounded-xl border border-brand-sand shadow-xs">
                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] uppercase tracking-widest font-bold text-brand-charcoal/40 mb-1.5">PRZÓD (FRONT)</span>
                          <div className="w-full bg-brand-cream/30 rounded-xl p-2 border border-brand-sand/30 flex justify-center items-center">
                            <BodyMap zoneStates={guest.zoneStates} onZoneStateChange={() => {}} gender={guest.gender} onGenderChange={() => {}} readOnly={true} forceView="front" compact={true} />
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] uppercase tracking-widest font-bold text-brand-charcoal/40 mb-1.5">TYŁ (BACK)</span>
                          <div className="w-full bg-brand-cream/30 rounded-xl p-2 border border-brand-sand/30 flex justify-center items-center">
                            <BodyMap zoneStates={guest.zoneStates} onZoneStateChange={() => {}} gender={guest.gender} onGenderChange={() => {}} readOnly={true} forceView="back" compact={true} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Exclusions warning box */}
                    <div className="mt-3 p-3 rounded-xl bg-brand-rose/5 border border-brand-rose/15 flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-brand-rose shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-[10px] font-bold text-brand-rose uppercase tracking-wide leading-none">
                          Krytyczne strefy wykluczone (Nie masować)
                        </h5>
                        <p className="text-[10px] text-brand-charcoal/80 mt-1 leading-snug">
                          {Object.entries(guest.zoneStates).filter(([_, state]) => state === "avoid").length > 0 ? (
                            <span className="font-semibold">
                              Unikaj stref:{" "}
                              {Object.entries(guest.zoneStates)
                                .filter(([_, state]) => state === "avoid")
                                .map(([id]) => BODY_ZONES.find((z) => z.id === id)?.label)
                                .join(", ")}
                            </span>
                          ) : (
                            "Brak zgłoszonych stref wykluczonych przez gościa."
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Preferences checklist */}
                  <div className="lg:col-span-7 flex flex-col gap-3.5">
                    
                    {/* 5-Sekundowy Przegląd (5-Second Therapist Glance Card) */}
                    <div className="bg-brand-charcoal text-white p-4 rounded-xl shadow-md space-y-3">
                      <div className="flex items-center gap-1.5 text-brand-clay">
                        <Sparkles className="w-3.5 h-3.5 text-brand-clay" />
                        <span className="text-[9px] uppercase tracking-widest font-bold">5-Sekundowe Podsumowanie Rytuału</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                        {/* Nacisk */}
                        <div className="pt-1.5 sm:pt-0 sm:pr-2">
                          <span className="text-[8px] uppercase tracking-widest text-white/40 font-medium block">NACISK</span>
                          <span className="text-xs font-bold text-white capitalize block mt-0.5">
                            {guest.pressure === "lekki" && "Lekki (Łagodny)"}
                            {guest.pressure === "sredni" && "Średni (Zbalansowany)"}
                            {guest.pressure === "mocny" && "Mocny (Intensywny)"}
                            {guest.pressure === "gleboki" && "Głęboki (Tkanki głębokie)"}
                          </span>
                        </div>

                        {/* Olejek */}
                        <div className="pt-2 sm:pt-0 sm:px-3">
                          <span className="text-[8px] uppercase tracking-widest text-white/40 font-medium block">ZAPACH / OLEJEK</span>
                          <span className="text-xs font-bold text-brand-sand block mt-0.5 truncate">
                            {selectedOil.name}
                          </span>
                          <span className="text-[9px] text-white/60 block truncate">{selectedOil.tagline}</span>
                        </div>

                        {/* Komunikacja */}
                        <div className="pt-2 sm:pt-0 sm:pl-3">
                          <span className="text-[8px] uppercase tracking-widest text-white/40 font-medium block">KOMUNIKACJA</span>
                          <span className="text-xs font-bold text-white block mt-0.5">
                            {guest.communication === "silence" ? "🚫 Sesja w ciszy" : "💬 Z przewodnikiem"}
                          </span>
                        </div>
                      </div>

                      {/* Body zones checklist */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2.5 border-t border-white/10">
                        {/* Target Zones */}
                        <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                          <span className="text-[8px] uppercase tracking-widest text-brand-clay font-bold block">⭐ INTENSYWNIE ROZMASOWAĆ</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {Object.entries(guest.zoneStates).filter(([_, state]) => state === "priority").length > 0 ? (
                              Object.entries(guest.zoneStates)
                                .filter(([_, state]) => state === "priority")
                                .map(([id]) => (
                                  <span key={id} className="bg-white/10 text-white text-[9px] px-1.5 py-0.5 rounded font-medium border border-white/10">
                                    {BODY_ZONES.find((z) => z.id === id)?.label}
                                  </span>
                                ))
                            ) : (
                              <span className="text-[9px] italic text-white/40">Brak stref priorytetowych</span>
                            )}
                          </div>
                        </div>

                        {/* Avoid Zones */}
                        <div className="p-2 bg-brand-rose/10 rounded-lg border border-brand-rose/20">
                          <span className="text-[8px] uppercase tracking-widest text-brand-rose font-bold block">🚫 BEZWZGLĘDNIE OMINĄĆ</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {Object.entries(guest.zoneStates).filter(([_, state]) => state === "avoid").length > 0 ? (
                              Object.entries(guest.zoneStates)
                                .filter(([_, state]) => state === "avoid")
                                .map(([id]) => (
                                  <span key={id} className="bg-brand-rose text-white text-[9px] px-1.5 py-0.5 rounded font-bold border border-brand-rose/30">
                                    {BODY_ZONES.find((z) => z.id === id)?.label}
                                  </span>
                                ))
                            ) : (
                              <span className="text-[9px] italic text-white/30">Brak wykluczonych stref</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Cabin Configuration Card */}
                    <div className="bg-white p-4 rounded-xl border border-brand-sand shadow-xs space-y-2">
                      <div className="flex items-center gap-1.5">
                        <Thermometer className="w-3.5 h-3.5 text-brand-clay" />
                        <span className="text-[8px] uppercase tracking-widest font-bold text-brand-charcoal/40">KONFIGURACJA GABINETU (OTOCZENIE)</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
                        <div className="p-2 bg-brand-cream/40 rounded-lg border border-brand-sand/40">
                          <span className="text-[7px] text-brand-charcoal/40 uppercase block">Podgrzewanie stołu</span>
                          <span className={`font-semibold ${guest.heating ? "text-emerald-600" : "text-brand-charcoal/50"}`}>
                            {guest.heating ? "WŁĄCZONE" : "WYŁĄCZONE"}
                          </span>
                        </div>
                        <div className="p-2 bg-brand-cream/40 rounded-lg border border-brand-sand/40">
                          <span className="text-[7px] text-brand-charcoal/40 uppercase block">Poduszka zagłówka</span>
                          <span className="font-semibold text-brand-charcoal">
                            {guest.pillow === "ultra_soft" ? "Ultra-miękka" : "Standardowa"}
                          </span>
                        </div>
                        <div className="p-2 bg-brand-cream/40 rounded-lg border border-brand-sand/40">
                          <span className="text-[7px] text-brand-charcoal/40 uppercase block">Muzyka w tle</span>
                          <span className="font-semibold text-brand-charcoal">
                            {guest.music === "ambient" ? "Ambient" : guest.music === "nature" ? "Dźwięki natury" : "Cisza / brak"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Guest Notes Block */}
                    <div className="bg-white p-4 rounded-xl border border-brand-sand shadow-xs flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-brand-clay" />
                        <span className="text-[8px] uppercase tracking-widest font-bold text-brand-charcoal/40">DODATKOWE UWAGI I WSKAZÓWKI GOŚCIA</span>
                      </div>
                      <p className="text-[11px] italic text-brand-charcoal/80 bg-brand-cream/40 p-2.5 rounded-lg border border-brand-sand/30 min-h-[40px] leading-relaxed">
                        {customNotes.trim() ? customNotes : "Brak dodatkowych uwag wprowadzonych przez gościa."}
                      </p>
                    </div>

                  </div>
                </div>
              </div>

              {/* Bottom alert panel matching design */}
              <div className="mt-4 flex flex-col sm:flex-row justify-between items-center bg-brand-oatmeal/60 border border-brand-sand p-3.5 rounded-xl gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-clay border border-brand-sand shrink-0">
                    <AlertTriangle className="w-4 h-4 text-brand-clay" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider block text-brand-charcoal">
                      WAŻNE: Przestrzegaj stref wykluczonych
                    </span>
                    <span className="text-[10px] text-brand-charcoal/60 leading-tight block mt-0.5">
                      Skup się na strefach docelowych oznaczonych na złoto zgodnie z preferencjami gościa.
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    id="btn-close-masseur-session"
                    onClick={handleResetSession}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-charcoal hover:bg-brand-charcoal/90 text-white text-xs font-bold tracking-wider uppercase transition-all shadow-xs cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Zakończ sesję (Reset)</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : currentStep === 0 ? (
            
            /* KROK 1: POWITANIE I WYBÓR ZABIEGU (Welcome & Treatment Selection) */
            <motion.div
              key="welcome-step"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full px-6 py-12"
            >
              <div className="text-center mb-10 max-w-2xl mx-auto">
                <span className="px-3.5 py-1.5 rounded-full bg-brand-clay/10 text-brand-clay text-[9px] font-medium uppercase tracking-widest">
                  Personalizacja Premium
                </span>
                <h2 className="font-sans text-3xl sm:text-4xl font-light mt-4 mb-3 tracking-widest uppercase text-brand-charcoal">
                  Witaj w BespokeTouch
                </h2>
                <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                  Spersonalizuj swój dzisiejszy masaż, aby idealnie odpowiadał Twoim potrzebom. Nasz interaktywny przewodnik pozwoli Ci określić strefy wymagające uwagi oraz preferencje otoczenia.
                </p>
              </div>

              {/* Guest name & Gender input field styled beautifully */}
              <div className="bg-white rounded-[24px] border border-brand-sand p-8 shadow-xs mb-8 space-y-6">
                <div>
                  <label htmlFor="guest-name" className="block text-[10px] font-medium uppercase tracking-widest text-brand-charcoal/60 mb-3">
                    Twoje Imię i Nazwisko
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-charcoal/30" />
                    <input
                      id="guest-name"
                      type="text"
                      required
                      placeholder="Wpisz swoje imię, np. Anna Kowalska..."
                      value={guest.name}
                      onChange={(e) => setGuest({ ...guest, name: e.target.value })}
                      className="w-full bg-brand-cream/40 text-brand-charcoal border border-brand-sand rounded-xl py-3.5 pl-12 pr-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-brand-clay focus:bg-white transition-all placeholder:text-brand-charcoal/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-widest text-brand-charcoal/60 mb-3">
                    Płeć (Wybór sylwetki do personalizacji)
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      id="welcome-gender-woman"
                      onClick={() => setGuest({ ...guest, gender: "woman" })}
                      className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        guest.gender === "woman"
                          ? "bg-brand-charcoal text-white border-brand-charcoal shadow-xs"
                          : "bg-brand-cream/40 border-brand-sand text-brand-charcoal/60 hover:bg-white hover:border-brand-charcoal/30"
                      }`}
                    >
                      <User className="w-4 h-4" />
                      <span>Kobieta</span>
                    </button>
                    <button
                      type="button"
                      id="welcome-gender-man"
                      onClick={() => setGuest({ ...guest, gender: "man" })}
                      className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        guest.gender === "man"
                          ? "bg-brand-charcoal text-white border-brand-charcoal shadow-xs"
                          : "bg-brand-cream/40 border-brand-sand text-brand-charcoal/60 hover:bg-white hover:border-brand-charcoal/30"
                      }`}
                    >
                      <User className="w-4 h-4" />
                      <span>Mężczyzna</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Treatment Selection Grid */}
              <div className="mb-8">
                <h3 className="text-[10px] font-medium uppercase tracking-widest text-brand-charcoal/60 mb-4 block">
                  Wybierz Masaż (Zabieg do spersonalizowania)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {MASSAGE_STYLES.map((style) => {
                    const isSelected = guest.selectedMassageId === style.id;
                    return (
                      <button
                        key={style.id}
                        id={`massage-style-card-${style.id}`}
                        onClick={() => setGuest({ ...guest, selectedMassageId: style.id })}
                        className={`text-left p-5 rounded-[24px] transition-all duration-300 border cursor-pointer relative flex flex-col justify-between ${
                          isSelected
                            ? "bg-white border-brand-clay shadow-xs ring-1 ring-brand-clay/30"
                            : "bg-white/60 border-brand-sand hover:bg-white hover:border-brand-charcoal/30"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <h4 className="font-sans font-medium text-xs tracking-wider uppercase text-brand-charcoal">
                              {style.name}
                            </h4>
                            <span className="text-[9px] bg-brand-oatmeal px-2.5 py-1 rounded-full font-medium text-brand-charcoal/60 uppercase tracking-wider">
                              {style.duration}
                            </span>
                          </div>
                          <p className="text-[11px] text-brand-charcoal/60 line-clamp-3 leading-relaxed">
                            {style.description}
                          </p>
                        </div>

                        {isSelected && (
                          <div className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-brand-clay flex items-center justify-center text-white">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active selection info card */}
              <AnimatePresence mode="wait">
                {selectedMassage && (
                  <motion.div
                    key={selectedMassage.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-brand-oatmeal/40 border border-brand-sand p-6 rounded-[24px] mb-8"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand-clay/10 flex items-center justify-center text-brand-clay shrink-0">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-[10px] font-medium uppercase tracking-widest text-brand-charcoal">
                          Dlaczego warto wybrać {selectedMassage.name}?
                        </h5>
                        <p className="text-xs text-brand-charcoal/70 mt-1.5 leading-relaxed">
                          {selectedMassage.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-3.5">
                          {selectedMassage.benefits.map((benefit, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 bg-white text-[9px] font-medium uppercase tracking-wider text-brand-charcoal/70 rounded-lg border border-brand-sand flex items-center gap-1"
                            >
                              <Check className="w-3 h-3 text-brand-sage" />
                              {benefit}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Start Action */}
              <button
                id="btn-start-personalization"
                onClick={handleNextStep}
                disabled={!guest.name.trim()}
                className={`w-full sm:w-auto self-center flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium tracking-widest uppercase text-xs transition-all duration-300 ${
                  guest.name.trim()
                    ? "bg-brand-charcoal text-white hover:bg-brand-charcoal/90 hover:shadow-lg hover:scale-[1.02] cursor-pointer"
                    : "bg-brand-charcoal/20 text-brand-charcoal/40 cursor-not-allowed"
                }`}
              >
                <span>Rozpocznij personalizację</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            
            /* MULTI-STEP SIDEBAR FLOW */
            <motion.div
              key="workspace-flow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col lg:flex-row"
            >
              {/* Left sidebar panel */}
              <Sidebar
                currentStep={currentStep}
                onStepClick={goToStep}
                completedSteps={completedSteps}
              />

              {/* Right content panel */}
              <div className="flex-1 p-6 sm:p-8 lg:p-12 flex flex-col justify-between max-w-5xl mx-auto w-full bg-white/30">
                <div className="flex-1">
                  
                  {/* STEP 1: OBSZARY PRACY (Body Map) */}
                  {currentStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="font-sans text-xl sm:text-2xl font-light tracking-widest uppercase text-brand-charcoal">
                          Obszary pracy
                        </h3>
                        <p className="text-xs text-brand-charcoal/60 mt-1.5 leading-relaxed">
                          Wskaż na sylwetce obszary, które wymagają szczególnej troski i intensywnego rozmasowania (⭐) lub strefy, które należy bezwzględnie pominąć (🚫).
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-2">
                        {/* Body map visualizer */}
                        <div className="md:col-span-6 flex justify-center">
                          <BodyMap
                            zoneStates={guest.zoneStates}
                            onZoneStateChange={handleZoneStateChange}
                            gender={guest.gender}
                            onGenderChange={(g) => setGuest(prev => ({ ...prev, gender: g }))}
                          />
                        </div>

                        {/* List/Quick indicators of selected zones */}
                        <div className="md:col-span-6 space-y-4">
                          <h4 className="text-[10px] font-medium uppercase tracking-widest text-brand-charcoal/50">
                            Zestawienie wybranych stref
                          </h4>
                          
                          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                            {/* Priority zones */}
                            <div className="p-4 bg-brand-clay/5 border border-brand-clay/20 rounded-[24px]">
                              <span className="text-[9px] font-medium uppercase tracking-widest text-brand-clay block mb-1.5">
                                Intensywna praca (Priorytet)
                              </span>
                              <div className="flex flex-wrap gap-1.5 mt-1">
                                {Object.entries(guest.zoneStates).filter(([_, state]) => state === "priority").length > 0 ? (
                                  Object.entries(guest.zoneStates)
                                    .filter(([_, state]) => state === "priority")
                                    .map(([id]) => (
                                      <span key={id} className="bg-white text-brand-charcoal text-[11px] px-2.5 py-1 rounded-lg border border-brand-sand font-medium shadow-xs">
                                        {BODY_ZONES.find((z) => z.id === id)?.label}
                                      </span>
                                    ))
                                ) : (
                                  <span className="text-[11px] italic text-brand-charcoal/40">Brak oznaczonych stref</span>
                                )}
                              </div>
                            </div>

                            {/* Avoid zones */}
                            <div className="p-4 bg-brand-rose/5 border border-brand-rose/20 rounded-[24px]">
                              <span className="text-[9px] font-medium uppercase tracking-widest text-brand-rose block mb-1.5">
                                Nie masować (Strefa wykluczona)
                              </span>
                              <div className="flex flex-wrap gap-1.5 mt-1">
                                {Object.entries(guest.zoneStates).filter(([_, state]) => state === "avoid").length > 0 ? (
                                  Object.entries(guest.zoneStates)
                                    .filter(([_, state]) => state === "avoid")
                                    .map(([id]) => (
                                      <span key={id} className="bg-white text-brand-charcoal text-[11px] px-2.5 py-1 rounded-lg border border-brand-sand font-medium shadow-xs">
                                        {BODY_ZONES.find((z) => z.id === id)?.label}
                                      </span>
                                    ))
                                ) : (
                                  <span className="text-[11px] italic text-brand-charcoal/40">Brak oznaczonych stref</span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Additional comments/notes textarea */}
                          <div className="p-5 bg-white border border-brand-sand rounded-[24px] shadow-xs space-y-2">
                            <label htmlFor="custom-notes-step1" className="block text-[10px] font-semibold uppercase tracking-widest text-brand-charcoal/60">
                              Dodatkowe uwagi / zalecenia dla masażysty
                            </label>
                            <span className="text-[9px] text-brand-charcoal/40 block leading-tight">
                              Wpisz zalecenia, bolesne punkty, alergie lub inne specyficzne wymagania.
                            </span>
                            <textarea
                              id="custom-notes-step1"
                              rows={3}
                              placeholder="Wpisz swoje uwagi, np. proszę o mocniejszy masaż karku, borykam się z lekkim bólem kolana, mam alergię na olejki cytrusowe..."
                              value={customNotes}
                              onChange={(e) => setCustomNotes(e.target.value)}
                              className="w-full bg-brand-cream/30 text-brand-charcoal border border-brand-sand/60 rounded-xl p-3.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-brand-clay focus:bg-white resize-none leading-relaxed placeholder:text-brand-charcoal/30"
                            />
                          </div>

                          {/* Quick tip */}
                          <div className="p-5 bg-brand-cream border border-brand-sand rounded-[24px] flex gap-3 text-xs text-brand-charcoal/60 leading-relaxed">
                            <Activity className="w-5 h-5 text-brand-clay shrink-0" />
                            <span>
                              Twoje wskazówki trafią na tablet terapeuty przed rozpoczęciem zabiegu, gwarantując bezpieczne i precyzyjnie dopasowane doświadczenie.
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: PREFERENCJE (Luxury Preference Suite) */}
                  {currentStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-8"
                    >
                      <div>
                        <h3 className="font-sans text-xl sm:text-2xl font-light tracking-widest uppercase text-brand-charcoal">
                          Twoje preferencje
                        </h3>
                        <p className="text-xs text-brand-charcoal/60 mt-1.5 leading-relaxed">
                          Dopasuj parametry zabiegu do swojego dzisiejszego samopoczucia.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        {/* Column 1: Pressure & Oils */}
                        <div className="space-y-6">
                          
                          {/* Pressure Choice */}
                          <div className="bg-white/80 border border-brand-sand p-6 rounded-[24px] shadow-xs">
                            <label className="block text-[10px] font-medium uppercase tracking-widest text-brand-charcoal/60 mb-2">
                              Siła nacisku (Intensywność)
                            </label>
                            <span className="text-[10px] text-brand-charcoal/40 block mb-4">
                              Wybierz optymalną głębokość pracy mięśniowej.
                            </span>

                            <div className="grid grid-cols-4 gap-2 bg-brand-oatmeal/40 p-1 rounded-xl border border-brand-sand/40">
                              {(["lekki", "sredni", "mocny", "gleboki"] as const).map((p) => {
                                const isSel = guest.pressure === p;
                                return (
                                  <button
                                    key={p}
                                    id={`pressure-btn-${p}`}
                                    onClick={() => setGuest({ ...guest, pressure: p })}
                                    className={`py-3.5 px-1 rounded-lg text-xs font-medium capitalize transition-all cursor-pointer ${
                                      isSel
                                        ? "bg-white text-brand-charcoal shadow-xs border border-brand-sand"
                                        : "text-brand-charcoal/50 hover:text-brand-charcoal"
                                    }`}
                                  >
                                    {p}
                                  </button>
                                );
                              })}
                            </div>

                            <p className="text-[11px] text-brand-charcoal/60 mt-3 text-center italic">
                              {guest.pressure === "lekki" && "Lekki: łagodny, relaksacyjny dotyk łagodzący stres."}
                              {guest.pressure === "sredni" && "Średni: zrównoważony nacisk, uniwersalne rozluźnienie."}
                              {guest.pressure === "mocny" && "Mocny: intensywna praca głęboko uwalniająca napięcia."}
                              {guest.pressure === "gleboki" && "Głęboki: terapeutyczne uwalnianie punktów spustowych."}
                            </p>
                          </div>

                          {/* Aromatherapy Oils selection */}
                          <div className="bg-white/80 border border-brand-sand p-6 rounded-[24px] shadow-xs">
                            <label className="block text-[10px] font-medium uppercase tracking-widest text-brand-charcoal/60 mb-1">
                              Olejek aromaterapeutyczny
                            </label>
                            <span className="text-[10px] text-brand-charcoal/40 block mb-4">
                              Rytuał zapachowy wspierający samopoczucie.
                            </span>

                            <div className="space-y-3">
                              {AROMATHERAPY_OILS.map((oil) => {
                                const isSel = guest.oilId === oil.id;
                                return (
                                  <button
                                    key={oil.id}
                                    id={`oil-card-${oil.id}`}
                                    onClick={() => setGuest({ ...guest, oilId: oil.id })}
                                    className={`w-full text-left p-4 rounded-2xl transition-all border flex items-center justify-between cursor-pointer ${
                                      isSel
                                        ? "bg-brand-clay/5 border-brand-clay shadow-xs"
                                        : "bg-white border-brand-sand hover:border-brand-charcoal/30"
                                    }`}
                                  >
                                    <div className="flex-1 pr-3">
                                      <div className="flex items-baseline gap-2">
                                        <h5 className="text-xs font-medium text-brand-charcoal">{oil.name}</h5>
                                        <span className="text-[9px] text-brand-clay uppercase tracking-widest font-medium">{oil.tagline}</span>
                                      </div>
                                      <p className="text-[10px] text-brand-charcoal/60 leading-relaxed mt-1">
                                        {oil.description}
                                      </p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${isSel ? "bg-brand-clay border-brand-clay text-white" : "border-brand-sand bg-white"}`}>
                                      {isSel && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                        </div>

                        {/* Column 2: Ambiance & Communication */}
                        <div className="space-y-6">
                          
                          {/* Ambiance preferences */}
                          <div className="bg-white/80 border border-brand-sand p-6 rounded-[24px] shadow-xs space-y-4">
                            <label className="block text-[10px] font-medium uppercase tracking-widest text-brand-charcoal/60">
                              Preferencje otoczenia
                            </label>

                            {/* Table heating */}
                            <div className="flex items-center justify-between p-3.5 bg-brand-cream/50 rounded-[16px] border border-brand-sand">
                              <div className="flex items-center gap-3">
                                <Flame className={`w-5 h-5 ${guest.heating ? "text-brand-clay" : "text-brand-charcoal/30"}`} />
                                <div>
                                  <span className="text-xs font-medium text-brand-charcoal block">Podgrzewanie stołu</span>
                                  <span className="text-[10px] text-brand-charcoal/40">Ciepły stół ułatwia rozluźnienie mięśni</span>
                                </div>
                              </div>
                              <button
                                id="toggle-table-heating"
                                onClick={() => setGuest({ ...guest, heating: !guest.heating })}
                                className={`w-12 h-6.5 rounded-full p-1 transition-colors cursor-pointer ${guest.heating ? "bg-brand-clay" : "bg-brand-charcoal/20"}`}
                              >
                                <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-xs transition-transform ${guest.heating ? "translate-x-5.5" : "translate-x-0"}`} />
                              </button>
                            </div>

                            {/* Headrest Pillow selection */}
                            <div className="flex items-center justify-between p-3.5 bg-brand-cream/50 rounded-[16px] border border-brand-sand">
                              <div className="flex items-center gap-3">
                                <Layers className="w-5 h-5 text-brand-clay/80" />
                                <div>
                                  <span className="text-xs font-medium text-brand-charcoal block">Poduszka zagłówka</span>
                                  <span className="text-[10px] text-brand-charcoal/40">Komfort dla twarzy i karku</span>
                                </div>
                              </div>
                              <div className="flex gap-1 bg-brand-oatmeal p-0.5 rounded-lg border border-brand-sand">
                                <button
                                  id="pillow-std"
                                  onClick={() => setGuest({ ...guest, pillow: "standard" })}
                                  className={`px-2.5 py-1.5 rounded-md text-[10px] font-medium cursor-pointer ${guest.pillow === "standard" ? "bg-white text-brand-charcoal" : "text-brand-charcoal/50"}`}
                                >
                                  Standardowa
                                </button>
                                <button
                                  id="pillow-soft"
                                  onClick={() => setGuest({ ...guest, pillow: "ultra_soft" })}
                                  className={`px-2.5 py-1.5 rounded-md text-[10px] font-medium cursor-pointer ${guest.pillow === "ultra_soft" ? "bg-white text-brand-charcoal" : "text-brand-charcoal/50"}`}
                                >
                                  Ultra-miękka
                                </button>
                              </div>
                            </div>

                            {/* Background Music choice */}
                            <div className="p-3.5 bg-brand-cream/50 rounded-[16px] border border-brand-sand space-y-2.5">
                              <div className="flex items-center gap-3">
                                <Volume2 className="w-5 h-5 text-brand-clay/80" />
                                <div>
                                  <span className="text-xs font-medium text-brand-charcoal block">Muzyka w tle</span>
                                  <span className="text-[10px] text-brand-charcoal/40">Ścieżka dźwiękowa seansu</span>
                                </div>
                              </div>
                              <div className="grid grid-cols-3 gap-1 bg-brand-oatmeal p-0.5 rounded-lg border border-brand-sand text-center">
                                {(["nature", "ambient", "silence"] as const).map((m) => {
                                  const isSel = guest.music === m;
                                  return (
                                    <button
                                      key={m}
                                      id={`music-btn-${m}`}
                                      onClick={() => setGuest({ ...guest, music: m })}
                                      className={`py-1.5 rounded-md text-[10px] font-medium cursor-pointer capitalize ${isSel ? "bg-white text-brand-charcoal shadow-xs" : "text-brand-charcoal/50"}`}
                                    >
                                      {m === "nature" ? "Natura" : m === "ambient" ? "Ambient" : "Cisza"}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                          </div>

                          {/* Communication preferences */}
                          <div className="bg-white/80 border border-brand-sand p-6 rounded-[24px] shadow-xs">
                            <label className="block text-[10px] font-medium uppercase tracking-widest text-brand-charcoal/60 mb-2">
                              Styl komunikacji z terapeutą
                            </label>
                            <span className="text-[10px] text-brand-charcoal/40 block mb-4">
                              Określ, jak bardzo interaktywny ma być Twój dzisiejszy seans.
                            </span>

                            <div className="grid grid-cols-1 gap-2">
                              <button
                                id="comm-silence"
                                onClick={() => setGuest({ ...guest, communication: "silence" })}
                                className={`p-4 rounded-2xl text-left transition-all border flex items-start gap-3 cursor-pointer ${
                                  guest.communication === "silence"
                                    ? "bg-brand-clay/5 border-brand-clay"
                                    : "bg-white border-brand-sand hover:border-brand-charcoal/30"
                                }`}
                              >
                                <MessageSquareOff className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                                <div>
                                  <span className="text-xs font-medium text-brand-charcoal block">Sesja w ciszy</span>
                                  <span className="text-[10px] text-brand-charcoal/50 block mt-1 leading-relaxed">
                                    Chcę się w pełni zrelaksować i ograniczyć rozmowę do niezbędnego minimum (np. upewnienie się o sile nacisku).
                                  </span>
                                </div>
                              </button>

                              <button
                                id="comm-guided"
                                onClick={() => setGuest({ ...guest, communication: "guided" })}
                                className={`p-4 rounded-2xl text-left transition-all border flex items-start gap-3 cursor-pointer ${
                                  guest.communication === "guided"
                                    ? "bg-brand-clay/5 border-brand-clay"
                                    : "bg-white border-brand-sand hover:border-brand-charcoal/30"
                                }`}
                              >
                                <Compass className="w-5 h-5 text-brand-clay shrink-0 mt-0.5" />
                                <div>
                                  <span className="text-xs font-medium text-brand-charcoal block">Sesja z przewodnikiem</span>
                                  <span className="text-[10px] text-brand-charcoal/50 block mt-1 leading-relaxed">
                                    Życzę sobie, by terapeuta informował mnie o zmianach stref, technice i na bieżąco pytał o odczucia komfortu.
                                  </span>
                                </div>
                              </button>
                            </div>
                          </div>

                        </div>

                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: PODSUMOWANIE (Client Hand-Off / Lock Screen) */}
                  {currentStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="max-w-xl mx-auto text-center py-10 space-y-6 flex flex-col items-center justify-center min-h-[400px]"
                    >
                      <div className="relative mb-4">
                        {/* Elegant glowing background rings representing luxury wellness safety */}
                        <div className="absolute inset-0 bg-brand-clay/10 rounded-full scale-150 animate-pulse" />
                        <div className="w-20 h-20 rounded-full bg-brand-clay text-white flex items-center justify-center shadow-lg relative z-10 border border-white/20">
                          <Lock className="w-8 h-8" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-sans text-xl sm:text-2xl font-light tracking-widest uppercase text-brand-charcoal">
                          Preferencje zapisane pomyślnie
                        </h3>
                        <p className="text-xs font-medium uppercase tracking-widest text-brand-clay">
                          Dziękujemy, {guest.name}.
                        </p>
                        <p className="text-xs text-brand-charcoal/60 leading-relaxed max-w-sm mx-auto">
                          Wszystkie Twoje życzenia, preferencje nacisku, zapachu oraz strefy wykluczone zostały bezpiecznie zablokowane i przygotowane do wglądu.
                        </p>
                      </div>

                      {/* Prominent notification matching requirements */}
                      <div className="p-5 bg-brand-oatmeal/50 border border-brand-sand rounded-[24px] text-xs text-brand-charcoal/80 leading-relaxed max-w-md shadow-xs">
                        Prosimy o przekazanie tabletu recepcjonistce lub swojemu masażyście.
                      </div>

                      <div className="pt-6 flex flex-col items-center gap-3">
                        {/* Hidden/discreet switch button to transition to Therapist Dashboard */}
                        <button
                          id="btn-goto-therapist"
                          onClick={() => setIsMasseurDashboard(true)}
                          className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-brand-sand bg-white text-brand-charcoal/70 hover:text-brand-charcoal hover:bg-brand-oatmeal hover:border-brand-charcoal/30 text-xs font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
                        >
                          <Eye className="w-4 h-4 text-brand-clay" />
                          <span>Przejdź do Panelu Masażysty</span>
                        </button>
                        <span className="text-[10px] text-brand-charcoal/30">Przycisk diagnostyczny dla personelu spa</span>
                      </div>
                    </motion.div>
                  )}

                </div>

                {/* Footer Controls: Navigation Buttons */}
                {currentStep < 3 && (
                  <div className="mt-12 flex items-center justify-between border-t border-brand-sand/40 pt-6">
                    <button
                      id="btn-prev-step"
                      onClick={handlePrevStep}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-full hover:bg-brand-oatmeal text-xs font-semibold text-brand-charcoal/60 hover:text-brand-charcoal transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Wstecz</span>
                    </button>

                    <div className="hidden sm:block text-[10px] uppercase tracking-widest font-semibold text-brand-charcoal/35">
                      Twój komfort. Nasza sztuka.
                    </div>

                    <button
                      id="btn-next-step"
                      onClick={handleNextStep}
                      className="flex items-center gap-1.5 px-6 py-3 rounded-full bg-brand-charcoal hover:bg-brand-charcoal/90 text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer"
                    >
                      <span>{currentStep === 2 ? "Zatwierdź i zablokuj" : "Zapisz i kontynuuj"}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Real-time elegant bottom clock or diagnostic note (no margin clutter) */}
      <footer className="bg-brand-cream border-t border-brand-sand/30 py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="text-[10px] text-brand-charcoal/40 font-medium">
          © 2026 BespokeTouch. Wszelkie prawa zastrzeżone.
        </span>
        <div className="flex items-center gap-4 text-[10px] text-brand-charcoal/40">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            System operacyjny: Tablet Desk V2
          </span>
          <span className="font-semibold text-brand-charcoal/50">
            Godzina: 10:00
          </span>
        </div>
      </footer>
    </div>
  );
}
