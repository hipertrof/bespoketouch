/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, Ban, CheckCircle, RotateCw, HelpCircle, AlertCircle } from "lucide-react";
import { BodyZoneId, ZoneState, ZoneConfig, BODY_ZONES } from "../types";
import { motion, AnimatePresence } from "motion/react";

import maleSilhouette from "../assets/images/male_silhouette_1783787547758.jpg";
import femaleSilhouette from "../assets/images/female_silhouette_1783787560041.jpg";

interface BodyMapProps {
  zoneStates: Record<BodyZoneId, ZoneState>;
  onZoneStateChange: (zoneId: BodyZoneId, state: ZoneState) => void;
  gender?: "man" | "woman";
  onGenderChange?: (gender: "man" | "woman") => void;
  readOnly?: boolean;
  forceView?: "front" | "back";
  compact?: boolean;
}

export default function BodyMap({
  zoneStates,
  onZoneStateChange,
  gender = "woman",
  onGenderChange = () => {},
  readOnly = false,
  forceView,
  compact = false
}: BodyMapProps) {
  const [view, setView] = useState<"front" | "back">("front");
  const [activePopover, setActivePopover] = useState<BodyZoneId | null>(null);

  const currentView = forceView || view;

  // Layout positions for nodes (percentages for responsive SVG placement)
  // X: 50 is center
  const frontNodes: { id: BodyZoneId; x: number; y: number; label: string }[] = [
    { id: "head_front", x: 50, y: 13, label: "Głowa / Twarz" },
    { id: "shoulders_front", x: 38, y: 22, label: "Barki (przód)" },
    { id: "chest", x: 50, y: 28, label: "Klatka piersiowa" },
    { id: "arms_front", x: 26, y: 38, label: "Ramiona (przód)" },
    { id: "abdomen", x: 50, y: 41, label: "Brzuch" },
    { id: "hands", x: 20, y: 55, label: "Dłonie" },
    { id: "thighs_front", x: 42, y: 62, label: "Uda (przód)" },
    { id: "feet", x: 44, y: 92, label: "Stopy" },
  ];

  const backNodes: { id: BodyZoneId; x: number; y: number; label: string }[] = [
    { id: "neck_back", x: 50, y: 13, label: "Kark / Szyja" },
    { id: "shoulders_back", x: 38, y: 22, label: "Barki (tył)" },
    { id: "upper_back", x: 50, y: 29, label: "Górny grzbiet" },
    { id: "lower_back", x: 50, y: 43, label: "Dolny grzbiet" },
    { id: "arms_back", x: 26, y: 38, label: "Ramiona (tył)" },
    { id: "hands", x: 20, y: 55, label: "Dłonie" },
    { id: "glutes", x: 50, y: 53, label: "Pośladki" },
    { id: "thighs_back", x: 42, y: 65, label: "Uda (tył)" },
    { id: "calves", x: 43, y: 80, label: "Łydki" },
    { id: "feet", x: 44, y: 92, label: "Stopy" },
  ];

  const activeNodes = currentView === "front" ? frontNodes : backNodes;

  const handleZoneClick = (zoneId: BodyZoneId) => {
    if (readOnly) return;
    setActivePopover(activePopover === zoneId ? null : zoneId);
  };

  const selectState = (zoneId: BodyZoneId, state: ZoneState) => {
    onZoneStateChange(zoneId, state);
    setActivePopover(null);
  };

  const sizeClasses = compact
    ? "w-[125px] h-[250px] sm:w-[150px] sm:h-[300px] md:w-[165px] md:h-[330px] lg:w-[155px] lg:h-[310px] xl:w-[170px] xl:h-[340px]"
    : "w-[200px] h-[380px] sm:h-[450px] md:h-[500px]";

  const nodeButtonSizeClass = compact ? "w-5 h-5 sm:w-6 sm:h-6" : "w-8 h-8";

  // Human body outline rendered from the high-quality attached assets
  const renderBodySilhouette = () => {
    const silhouetteImage = gender === "man" ? maleSilhouette : femaleSilhouette;
    return (
      <div
        className={`${sizeClasses} bg-no-repeat transition-all duration-300`}
        style={{
          backgroundImage: `url(${silhouetteImage})`,
          backgroundSize: "200% 100%",
          backgroundPosition: currentView === "front" ? "0% 0%" : "100% 0%",
          mixBlendMode: "multiply",
          opacity: 0.85,
        }}
      />
    );
  };

  const getZoneColor = (state: ZoneState) => {
    switch (state) {
      case "priority":
        return "bg-brand-clay text-white shadow-lg shadow-brand-clay/40 ring-2 ring-brand-clay/20 animate-pulse";
      case "avoid":
        return "bg-brand-rose text-white shadow-lg shadow-brand-rose/40 ring-2 ring-brand-rose/20";
      default:
        return "bg-white text-brand-charcoal/60 border border-brand-charcoal/20 hover:border-brand-charcoal/50 hover:scale-110";
    }
  };

  const getZoneIcon = (state: ZoneState) => {
    switch (state) {
      case "priority":
        return <Star className={`${compact ? "w-2.5 h-2.5" : "w-3.5 h-3.5"} fill-current`} />;
      case "avoid":
        return <Ban className={compact ? "w-2.5 h-2.5" : "w-3.5 h-3.5"} />;
      default:
        return <div className={`rounded-full bg-brand-charcoal/40 ${compact ? "w-1 h-1" : "w-1.5 h-1.5"}`} />;
    }
  };

  return (
    <div id="body-map-container" className={`flex flex-col items-center w-full max-w-md mx-auto ${compact ? "p-0 bg-transparent border-0" : "p-4 bg-brand-cream/50 rounded-[24px] border border-brand-sand"}`}>
      {/* Top Controls: View Toggles */}
      {!forceView && (
        <div className="flex justify-center items-center w-full mb-4 px-2">
          {/* View Selection */}
          <div className="flex items-center gap-1.5 bg-brand-oatmeal p-0.5 rounded-full border border-brand-sand/50">
            <button
              id="view-btn-front"
              onClick={() => {
                setView("front");
                setActivePopover(null);
              }}
              className={`px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider transition-all cursor-pointer ${
                view === "front"
                  ? "bg-white text-brand-charcoal shadow-xs"
                  : "text-brand-charcoal/50 hover:text-brand-charcoal"
              }`}
            >
              Przód
            </button>
            <button
              id="view-btn-back"
              onClick={() => {
                setView("back");
                setActivePopover(null);
              }}
              className={`px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider transition-all cursor-pointer ${
                view === "back"
                  ? "bg-white text-brand-charcoal shadow-xs"
                  : "text-brand-charcoal/50 hover:text-brand-charcoal"
              }`}
            >
              Tył
            </button>
          </div>
        </div>
      )}

      {/* Interactive Silhouette Area */}
      <div className={`relative w-full flex justify-center items-center overflow-visible select-none bg-white/40 rounded-[24px] ${compact ? "py-1.5 border-0 bg-transparent" : "py-3 border border-brand-sand/30"}`}>
        {/* Symmetrical backgrounds for double nodes */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          {renderBodySilhouette()}
        </div>

        {/* Left-right guidelines layout */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Subtle decoration lines representing luxurious Japandi sketches */}
        </div>

        {/* Nodes layer */}
        <div className={`relative overflow-visible ${sizeClasses}`}>
          {activeNodes.map((node) => {
            const state = zoneStates[node.id];
            
            // Shoulders/arms/hands/thighs/calves/feet can be mirrored on left and right!
            // Let's implement dual mirror rendering for beautiful visual feedback
            const isSymmetric = [
              "shoulders_front",
              "shoulders_back",
              "arms_front",
              "arms_back",
              "hands",
              "thighs_front",
              "thighs_back",
              "calves",
              "feet"
            ].includes(node.id);
            const positions = isSymmetric
              ? [
                  { x: node.x, y: node.y },
                  { x: 100 - node.x, y: node.y }, // Mirrored position
                ]
              : [{ x: node.x, y: node.y }];

            return (
              <React.Fragment key={node.id}>
                {positions.map((pos, index) => (
                  <button
                    key={`${node.id}-${index}`}
                    id={`node-${node.id}-${index}`}
                    onClick={() => handleZoneClick(node.id)}
                    disabled={readOnly}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-300 z-10 pointer-events-auto ${nodeButtonSizeClass} ${getZoneColor(state)}`}
                    title={`${node.label}: ${state === "priority" ? "Priorytet" : state === "avoid" ? "Nie masować" : "Standard"}`}
                  >
                    {getZoneIcon(state)}
                  </button>
                ))}

                {/* Symmetrical connectors or highlighted lines */}
                {state !== "standard" && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                    {positions.map((pos, index) => (
                      <circle
                        key={`ring-${node.id}-${index}`}
                        cx={`${pos.x}%`}
                        cy={`${pos.y}%`}
                        r={state === "priority" ? "20" : "16"}
                        className={`fill-none stroke-2 ${state === "priority" ? "stroke-brand-clay/30 animate-pulse" : "stroke-brand-rose/30"}`}
                      />
                    ))}
                  </svg>
                )}

                {/* Label tooltips always visible in clean typography or when hovering */}
                <span
                  style={{
                    left: `${isSymmetric ? 50 : node.x}%`,
                    top: `${node.y - 4}%`,
                  }}
                  className="absolute -translate-x-1/2 pointer-events-none text-[10px] font-medium text-brand-charcoal/50 bg-brand-cream/90 px-1 py-0.5 rounded border border-brand-sand/30 whitespace-nowrap opacity-60 hover:opacity-100 transition-opacity"
                >
                  {node.label}
                </span>
              </React.Fragment>
            );
          })}

          {/* Clean Micro-Popover menu */}
          <AnimatePresence>
            {activePopover && (
              <motion.div
                id="popover-menu"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.15 }}
                className="absolute left-1/2 bottom-[15%] -translate-x-1/2 bg-white rounded-[24px] shadow-lg border border-brand-sand p-5 z-30 w-64 text-brand-charcoal"
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-brand-oatmeal">
                  <span className="font-medium text-[10px] text-brand-charcoal tracking-widest uppercase">
                    {BODY_ZONES.find((z) => z.id === activePopover)?.label || "Strefa ciała"}
                  </span>
                  <button
                    onClick={() => setActivePopover(null)}
                    className="text-brand-charcoal/40 hover:text-brand-charcoal text-[10px] font-medium uppercase tracking-wider"
                  >
                    Zamknij
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    id="btn-state-priority"
                    onClick={() => selectState(activePopover, "priority")}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-brand-clay/10 text-brand-clay hover:bg-brand-clay hover:text-white transition-colors text-[10px] uppercase tracking-wider font-medium text-left group"
                  >
                    <span className="flex items-center gap-2">
                      <Star className="w-3.5 h-3.5 fill-current group-hover:fill-white" />
                      <span>Obszar priorytetowy</span>
                    </span>
                  </button>

                  <button
                    id="btn-state-standard"
                    onClick={() => selectState(activePopover, "standard")}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-brand-oatmeal text-brand-charcoal hover:bg-brand-sand transition-colors text-[10px] uppercase tracking-wider font-medium text-left"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Standardowa uwaga</span>
                    </span>
                  </button>

                  <button
                    id="btn-state-avoid"
                    onClick={() => selectState(activePopover, "avoid")}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-brand-rose/10 text-brand-rose hover:bg-brand-rose hover:text-white transition-colors text-[10px] uppercase tracking-wider font-medium text-left group"
                  >
                    <span className="flex items-center gap-2">
                      <Ban className="w-3.5 h-3.5" />
                      <span>Nie masować</span>
                    </span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Legend / Info bar under map */}
      <div className="w-full mt-4 flex flex-col gap-2 bg-brand-oatmeal/60 p-4 rounded-[24px] border border-brand-sand text-[10px] tracking-wider uppercase text-brand-charcoal/70">
        <div className="flex items-center justify-around gap-2 flex-wrap">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-3 h-3 rounded-full bg-brand-clay flex items-center justify-center text-white scale-90"><Star className="w-2 h-2 fill-current"/></span>
            <span>Intensywna praca</span>
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-3 h-3 rounded-full bg-brand-rose flex items-center justify-center text-white scale-90"><Ban className="w-2 h-2"/></span>
            <span>Strefa wykluczona</span>
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-brand-charcoal/30"></span>
            <span>Standardowa praca</span>
          </span>
        </div>
        {!readOnly && (
          <div className="flex items-start gap-1.5 text-[9px] tracking-normal normal-case text-brand-charcoal/50 mt-1.5 pt-1.5 border-t border-brand-sand/40 leading-relaxed">
            <HelpCircle className="w-3.5 h-3.5 shrink-0 text-brand-clay" />
            <span>Klikaj na punkty ciała, aby spersonalizować intensywność masażu dla każdego obszaru. Dane zostaną zapisane w panelu masażysty.</span>
          </div>
        )}
      </div>
    </div>
  );
}
